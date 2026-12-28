import { PrismaClient, Prisma } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/library";
import type KaikiSapphireClient from "../lib/Kaiki/KaikiSapphireClient";
import { QualifiedService } from "./Service";
import { EmbedBuilder, Message } from "discord.js";

export const MAX_LINK_FIXES_PER_GUILD = 15;

export type GuildFix = { src: string; dest: string };

/**
* ASCII case-insensitive compare against the original string, makes match indices
* stay aligned with the message...
*/
function matchesAt(s: string, i: number, needle: string): boolean {
    if (i + needle.length > s.length) return false;
    for (let j = 0; j < needle.length; j++) {
        let c = s.charCodeAt(i + j);
        if (c >= 65 && c <= 90) c += 32;
        if (c !== needle.charCodeAt(j)) return false;
    }
    return true;
}

/** 
* Single left-to-right pass.
* Replacement output is never re-scanned, and `dest` is inserted literally
* unlike [string.replace()]{@link String#replace}, which interprets `$&`.
*/
export function applyLinkFixes(content: string, fixes: GuildFix[]): string | null {
    let out = "";
    let pos = 0;

    for (let i = 0; i < content.length;) {
        let fix: GuildFix | undefined;
        for (const f of fixes) {
            if (f.src.length > 0 && matchesAt(content, i, f.src)) {
                fix = f;
                break;
            }
        }

        if (!fix) {
            i++;
            continue;
        }

        out += content.slice(pos, i) + fix.dest;
        i += fix.src.length;
        pos = i;
    }

    return pos === 0 ? null : out + content.slice(pos);
}

export default class LinkFixService extends QualifiedService {
    private mappedLinkFixes: Map<string, GuildFix[]>;

    constructor(client: KaikiSapphireClient<true>, orm: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>) {
        super(client, orm);

        this.mappedLinkFixes = new Map();
    }

    public async init(): Promise<void> {
        await this.reload();
    }

    public async reload(): Promise<void> {
        try {
            const rows = await this.orm.linkFixes.findMany();
            const mapped = new Map<string, GuildFix[]>();

            for (const { GuildId, SourceUrl, DestinationUrl } of rows) {
                if (!SourceUrl) continue;

                const guildId = String(GuildId);
                const fix: GuildFix = { src: SourceUrl.toLowerCase(), dest: DestinationUrl };
                const fixes = mapped.get(guildId);

                if (fixes) fixes.push(fix);
                else mapped.set(guildId, [fix]);
            }

            for (const fixes of mapped.values()) {
                fixes.sort((a, b) => b.src.length - a.src.length);
            }

            this.mappedLinkFixes = mapped;
        } catch (err) {
            this.client.logger.error(`LinkFixService | Failed to load link fixes: ${err}`);
        }
    }

    public checkRun(message: Message<true>): void {
        const fixes = this.mappedLinkFixes.get(message.guildId);
        if (!fixes) return;

        const updated = applyLinkFixes(message.content, fixes);
        if (updated === null) return;

        void this.replaceRun(message, updated);
    }

    private async replaceRun(message: Message<true>, content: string): Promise<void> {
        try {
            if (!message.deletable) return;
            await message.delete();
            await message.channel.send({
                embeds: [
                    new EmbedBuilder()
                        .setTitle("Link Fix Applied")
                        .setAuthor({
                            iconURL: message.author.displayAvatarURL(),
                            name: message.author.displayName,
                        })
                        .setDescription(content)
                        .withOkColor(message.guild),
                ],
            });
        } catch (err) {
            this.client.logger.warn(`LinkFixService | Failed to apply link fix in guild ${message.guildId}: ${err}`);
        }
    }
}

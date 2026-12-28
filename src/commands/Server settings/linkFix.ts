import { ApplyOptions } from "@sapphire/decorators";
import { EmbedBuilder, Message } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import KaikiCommand from "../../lib/Kaiki/KaikiCommand";
import { Args, UserError } from "@sapphire/framework";
import { LinkFixes } from "@prisma/client";
import { MAX_LINK_FIXES_PER_GUILD } from "../../services/LinkFixService";

@ApplyOptions<KaikiCommandOptions>({
    name: "linkfix",
    description: "Configure automatic link fixing from one site to another. When a user posts a link containing the old domain, the bot will automatically edit the message to replace it with the new domain. Provide no paramteters to see the list.",
    requiredUserPermissions: ["ManageMessages"],
    usage: ["", "twitter.com vxtwitter.com"],
    preconditions: ["GuildOnly"],
})
export default class LinkFixCommand extends KaikiCommand {
    public async messageRun(message: Message<true>, args: Args) {
        const db = await this.client.orm.linkFixes.findMany({
            where: {
                GuildId: BigInt(message.guildId),
            },
        });
        
        if (args.finished) {
            return this.showLinkFixes(message, db);
        }

        if (db.length >= MAX_LINK_FIXES_PER_GUILD) {
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setTitle("Link Fix Limit Reached")
                        .setDescription(`You can only have ${MAX_LINK_FIXES_PER_GUILD} link fixes per server. Please remove one before adding another.`)
                        .withErrorColor(message),
                ],
            });
        }

        const sourceUrl = (await args.pick("url")).host.toLowerCase();
        let destinationUrl;
        if (!args.finished) {
            // This will throw User Error if arg isnt a valid URL
            destinationUrl = (await args.pick("url"))?.host.toLowerCase();
        }
        const sourceUrlEntry = db.find((entry) => entry.SourceUrl === sourceUrl);

        if (!destinationUrl) {
            if (!sourceUrlEntry) {
                throw new UserError({
                    identifier: "LinkFixNotFound",
                    message: `No link fix found for \`${sourceUrl}\`. Please provide a destination URL to add a new link fix.`,
                });
            }
            await this.client.orm.linkFixes.delete({
                where: {
                    Id: sourceUrlEntry.Id,
                    GuildId: BigInt(message.guildId),
                    SourceUrl: sourceUrl,
                },
            });
            await this.client.linkFixService.reload();
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setTitle("Link Fix Removed")
                        .setDescription(`\`${sourceUrl}\` will no longer be automatically replaced.`)
                        .withOkColor(message),
                ],
            });
        }

        if (sourceUrl === destinationUrl) {
            throw new UserError({
                identifier: "SameSourceAndDestination",
                message: "The source and destination URLs cannot be the same.",
            });
        }

        const existingFix = await this.client.orm.linkFixes.findFirst({
            where: {
                GuildId: BigInt(message.guildId),
                SourceUrl: sourceUrl,
            },
        });

        if (existingFix) {
            throw new UserError({
                identifier: "LinkFixAlreadyExists",
                message: `A link fix for \`${sourceUrl}\` already exists. Please remove it before adding a new one.`,
            });
        }

        await this.client.orm.linkFixes.create({
            data: {
                GuildId: BigInt(message.guildId),
                SourceUrl: sourceUrl,
                DestinationUrl: destinationUrl,
            },
        });
        await this.client.linkFixService.reload();

        return message.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle("Link Fix Added")
                    .setDescription(`\`${sourceUrl}\` will now be replaced with \`${destinationUrl}\``)
                    .withOkColor(message),
            ],
        });
    }

    private async showLinkFixes(message: Message<true>, db: LinkFixes[]) {

        if (!db || db.length === 0) {
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setTitle("Link Fixes")
                        .addFields(
                            { name: "From", value: "Not set", inline: true },
                            { name: "To", value: "Not set", inline: true }
                        )
                        .withOkColor(message),
                ],
            });
        }

        const fields = db.map((entry) => `\`${entry.SourceUrl}\` *->* \`${entry.DestinationUrl}\``).join("\n");

        return message.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle("Link Fixes")
                    .setDescription(fields)
                    .withOkColor(message),
            ],
        });
    }
}

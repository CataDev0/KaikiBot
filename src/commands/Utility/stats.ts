import process from "process";
import { ApplyOptions } from "@sapphire/decorators";
import { version as sapphireVersion } from "@sapphire/framework";
import { sendPaginatedMessage } from "discord-js-button-pagination-ts";
import { ChannelType, EmbedBuilder, Message, time, version } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import KaikiCommand from "../../lib/Kaiki/KaikiCommand";
import Constants from "../../struct/Constants";

@ApplyOptions<KaikiCommandOptions>({
    name: "stats",
    aliases: ["statistics", "botstats"],
    usage: "",
    description: "Statistics and information about the bot application",
    minorCategory: "Info",
})
export default class StatsCommand extends KaikiCommand {
    public async messageRun(message: Message) {
        const packageJSON = this.client.package;
        const { cache } = this.client.guilds;
        const pages = [
            new EmbedBuilder()
                .setAuthor({
                    name: `${packageJSON.name} v${packageJSON.version}`,
                    iconURL: message.client.user.displayAvatarURL(),
                    url: Constants.LINKS.REPO_URL,
                })
                .setDescription("Detailed statistics")
                .addFields([
                    {
                        name: "Memory Usage",
                        value: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`,
                        inline: true,
                    },
                    {
                        name: "Uptime",
                        value: time(
                            new Date(Date.now() - process.uptime() * 1000),
                            "R"
                        ),
                        inline: true,
                    },
                    {
                        name: "Users",
                        value: `${message.client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0)} (${message.client.users.cache.size} cached)`,
                        inline: true,
                    },
                    {
                        name: "Presence",
                        value: (() => {
                            const counts = cache.reduce(
                                (acc, g) => {
                                    g.channels.cache.forEach((ch) => {
                                        if (ch.type === ChannelType.GuildVoice) acc.voice++;
                                        else if (ch.type !== ChannelType.GuildCategory) acc.text++;
                                    });
                                    return acc;
                                },
                                { text: 0, voice: 0 }
                            );
                            return `Guilds: **${cache.size}**\nText channels: **${counts.text}**\nVoice channels: **${counts.voice}**`;
                        })(),
                        inline: true,
                    },
                ])
                .withOkColor(message),
            new EmbedBuilder()
                .setDescription("**Built using**:")
                .addFields([
                    {
                        name: "Discord.js",
                        value: `[Discord.js](https://discord.js.org/#/ 'Discord.js website') v${version}`,
                        inline: true,
                    },
                    {
                        name: "@Sapphire/framework",
                        value: `[sapphirejs](https://www.sapphirejs.dev/ 'sapphirejs website') v${sapphireVersion}`,
                        inline: true,
                    },
                    {
                        name: "Runtime",
                        value: `[${process.isBun ? "Bun" : "Node.js"}](${process.isBun ? "https://bun.sh/" : "https://nodejs.org/en/"}) ${process.versions.bun || process.versions.node} (${process.env.NODE_ENV})`,
                        inline: true,
                    }
                ])
                .setAuthor({
                    name: `© ${new Date().getFullYear()} @Cata`,
                    iconURL: message.client.user.displayAvatarURL(),
                    url: packageJSON.repository.url,
                })
                .withOkColor(message),
        ];

        if (process.env.npm_config_user_agent) {
            pages[1].addFields([
                {
                    name: "Package Manager",
                    value: this.formatPackageManagerInfo(process.env.npm_config_user_agent!),
                    inline: true,
                },
            ])
        }

        return sendPaginatedMessage(message, pages);
    }

    private formatPackageManagerInfo(userAgent: string): string {
        const [packageManager, version] = userAgent.split("/");

        return `[**${packageManager}**](${this.packageManagers[packageManager as keyof typeof this.packageManagers]}) v${version}`;
    }

    private packageManagers = Object.freeze({
        npm: "https://npmjs.com/",
        yarn: "https://yarnpkg.com/",
        pnpm: "https://pnpm.io/",
        bun: "https://bun.sh/",
    });
}

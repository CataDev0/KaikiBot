import { ChatInputCommandInteraction, EmbedBuilder, GuildMember, Message, User } from "discord.js";
import InteractionsImageData from "../Interfaces/Common/InteractionsImageData";
import KaikiUtil from "../KaikiUtil";
import { UserError } from "@sapphire/framework";

export default class APIProcessor {
    static async processImageAPIRequest(
        source: Message | ChatInputCommandInteraction,
        site: string,
        data: InteractionsImageData,
        jsonProperty: string | string[],
        mention?: GuildMember | User | null
    ): Promise<EmbedBuilder> {
        const { color } = data;

        const image = await APIProcessor.processFetchRequest(
            site,
            jsonProperty
        );

        const author = source instanceof Message ? source.author : source.user;

        const embed = new EmbedBuilder({
            image: { url: image },
            footer: {
                icon_url: author.displayAvatarURL(),
                text: author.username,
            },
        }).setColor(color);

        if (mention && data.action) {
            embed.setDescription(
                `${author.username} ${data.action} ${mention instanceof GuildMember ? mention.user.username : mention.username} ${data.append ?? ""}`
            );
        } else if (data.action && data.appendable) {
            embed.setDescription(
                `${author.username} ${data.action} ${data.append ?? ""}`
            );
        }

        return embed;
    }

    private static async processFetchRequest(
        site: RequestInfo,
        jsonProperty: string | string[]
    ): Promise<string> {
        const response = await fetch(site, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "User-Agent": "KaikiBot (Catadev, https://kaikibot.xyz)",
            },
        });
        KaikiUtil.checkResponse(response);
        return KaikiUtil.json(response, jsonProperty)
            .catch((e) => {
                throw new UserError({
                    ...e,
                    identifier: "APIProcessorError",
                });
            });
    }
}

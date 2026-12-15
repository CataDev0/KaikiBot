import { ApplyOptions } from "@sapphire/decorators";
import {
    ChatInputCommandFinishPayload,
    Command,
    Events,
    Listener,
    ListenerOptions,
} from "@sapphire/framework";
import * as colorette from "colorette";

@ApplyOptions<ListenerOptions>({
    event: Events.ChatInputCommandFinish,
})
export class ChatInputCommandFinish extends Listener {
    public async run(interaction: ChatInputCommandFinishPayload["interaction"], command: Command, payload: ChatInputCommandFinishPayload) {
        const guildStr = interaction.inGuild()
            ? `Guild: ${colorette.greenBright(interaction.guild?.name || "N/A")} [${colorette.greenBright(interaction.guildId)}]`
            : `DM Channel: [${colorette.greenBright(interaction.channelId)}]`;

        this.container.logger.info(
            `      > Command: ${colorette.greenBright(command.name)}
        User: ${colorette.greenBright(interaction.user.username)} [${colorette.greenBright(interaction.user.id)}]
        ${guildStr}`
        );

        interaction.client.cache.incrementCommand(command.name);
    }
}

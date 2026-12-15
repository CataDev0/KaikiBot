import { ApplyOptions } from "@sapphire/decorators";
import {
    Events,
    Listener,
    ListenerOptions,
    ChatInputCommandDeniedPayload, PreconditionError,
    UserError
} from "@sapphire/framework";
import { EmbedBuilder, InteractionReplyOptions } from "discord.js";
import * as colorette from "colorette";

@ApplyOptions<ListenerOptions>({
    event: Events.ChatInputCommandDenied,
})
export default class ChatInputCommandDenied extends Listener {
    // Ran when precondition check blocks a command

    public async run(
        error: UserError | PreconditionError,
        payload: ChatInputCommandDeniedPayload
    ): Promise<void> {

        // Do not log stack trace of normal precondition commands
        // They are not errors
        if (error.identifier.toLowerCase().startsWith("precondition")) {
            this.container.logger.error(
                `        ${error.name} | Cmd: ${colorette.greenBright(payload.command.name)} | User: ${colorette.greenBright(payload.interaction.user.username)} [${colorette.greenBright(payload.interaction.user.id)}] |  ${error.message}`
            );
        }

        // Some commands might throw real errors, we log the stack here.
        else {
            this.container.logger.error(
                `        ${error.name} | Cmd: ${colorette.greenBright(payload.command.name)} | User: ${colorette.greenBright(payload.interaction.user.username)} [${colorette.greenBright(payload.interaction.user.id)}] | GID/CID: ${colorette.greenBright(payload.interaction.guildId || payload.interaction.channelId)} | ${error.message} ${error.identifier} ${error.stack}`
            );
        }

        const messageOptions: InteractionReplyOptions = {
            ephemeral: true,
            embeds: [
                new EmbedBuilder({
                    title: error.name,
                    description: error.message,
                    footer: { text: error.identifier },
                }).withErrorColor(payload.interaction.guild ?? undefined),
            ],
        };

        if (payload.interaction.isRepliable() && !payload.interaction.replied) {
            await payload.interaction.reply(messageOptions);
        }
    }
}

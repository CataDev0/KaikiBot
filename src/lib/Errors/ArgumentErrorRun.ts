import {
    DiscordAPIError,
    EmbedBuilder,
    EmbedData,
    Message,
    PermissionsBitField,
} from "discord.js";
import {
    ChatInputCommandDeniedPayload,
    ChatInputCommandErrorPayload,
    Identifiers,
    MessageCommandDeniedPayload,
    UserError,
} from "@sapphire/framework";
import KaikiCommand from "../Kaiki/KaikiCommand";

type ErrorContext = {
    message: Message;
    command: KaikiCommand;
    commandContext: Record<string, unknown>;
};

type Payload = MessageCommandDeniedPayload | ChatInputCommandDeniedPayload | ChatInputCommandErrorPayload;

const IdentifierEntries = Object.freeze({
    "argsMissing": argsMissingErrorRun,
    "APIProcessorError": apiProcessorErrorRun,
});

function isMessagePayload(payload: Payload): payload is MessageCommandDeniedPayload {
    return Object.hasOwn(payload, "message");
}

function argsMissingErrorRun(error: UserError & { identifier: Identifiers.ArgsMissing, context: ErrorContext }, payload: Payload) {
    const errorContext = error.context;
    const prefix = errorContext.commandContext.prefix;
    const emb: EmbedData = {};

    error.message = "This command requires more arguments";

    if (Array.isArray(errorContext.command.usage)) {
        // Slice for embed field limits safety
        emb.fields = errorContext.command.usage.slice(0, 15).map((usage, i) =>
            Object({
                name: `Usage #${i + 1}`,
                value: `\`${prefix}${errorContext.command.name} ${usage}\``,
            })
        );
    } else {
        emb.fields = [
            {
                name: "Usage",
                value: `\`${prefix}${errorContext.command.name} ${errorContext.command.usage}\``,
            },
        ];
    }
    return emb;
}

function apiProcessorErrorRun(error: UserError & { identifier: "APIProcessorError", context: ErrorContext }, payload: Payload) {
    const user = isMessagePayload(payload) ? payload.message.author : payload.interaction.user;
    payload.command.store.container.client.logger.error(
        `        ${error.name} | Cmd: ${payload.command.name} | User: ${user.username} [${user.id}] | GID/CID: ${isMessagePayload(payload) ? payload.message.guildId || payload.message.channelId : payload.interaction.channelId} | ${error.message} ${error.identifier} ${error.stack}`
    );
    return { "description": "Failed to fetch the image from the API. Please try again later." } as EmbedData;
}

export default async (
    error: Error,
    payload: MessageCommandDeniedPayload | ChatInputCommandDeniedPayload | ChatInputCommandErrorPayload
) => {
    let emb: EmbedData = {
        title: "Error",
    };

    if (error instanceof UserError) {
        // Handle UserError cases
        emb.title = "User Error";

        const functionToRun = IdentifierEntries[error.identifier as keyof typeof IdentifierEntries];
        if (functionToRun) {
            const result = functionToRun(error as any, payload);
            Object.assign(emb, result);
        }
        else {
            emb.description = error.message || "An unknown user error occurred.";
        }
    }

    const ismp = isMessagePayload(payload);

    // Handle DiscordAPIError 50013
    // Indicates Client is Missing Permissions
    // https://discord.com/developers/docs/topics/opcodes-and-status-codes#json
    // Usually occurs when bot does not have embed links permission or send messages permission in the channel
    if (error instanceof DiscordAPIError && error.code === 50013) {
        const channel = ismp ? payload.message.channel : payload.interaction.channel;

        if (channel && channel.isTextBased() && channel.isDMBased() === false) {
            const hasSendMessagesPermission = channel
                .permissionsFor(ismp ? payload.message.client.user! : payload.interaction.client.user!)
                ?.has(PermissionsBitField.Flags.SendMessages);

            const hasEmbedLinksPermission = channel
                .permissionsFor(ismp ? payload.message.client.user! : payload.interaction.client.user!)
                ?.has(PermissionsBitField.Flags.EmbedLinks);

            // Cannot send messages in the channel, so we cannot reply to the user
            if (hasSendMessagesPermission === false) {
                return;
            }
            else if (hasEmbedLinksPermission === false) {
                return (ismp ? payload.message.reply : payload.interaction.reply)("I need `Embed Links` permission in the channel in order to display embeds.");
            }
            else {
                // This should not happen, but just in case, we will log the error and return
                (ismp ? payload.message.client : payload.interaction.client).logger.error(
                    "DiscordAPIError 50013 occurred, but bot has both SendMessages and EmbedLinks permissions in the channel. This should not happen."
                );
                return;
            }
        }
        // We cannot send messages, nor reply to the user
        return;
    }

    const messageOptions: { embeds: EmbedBuilder[] } = {
        embeds: [
            new EmbedBuilder(emb)
                .setDescription(emb.description || error.message || null)
                .withErrorColor(ismp ? payload.message : payload.interaction),
        ],
    };

    if (ismp) {
        Object.assign(messageOptions, { ephemeral: true });
    }

    await (ismp ? payload.message : payload.interaction).reply(messageOptions);
};

import { AllFlowsPrecondition } from "@sapphire/framework";
import {
    ChatInputCommandInteraction,
    ContextMenuCommandInteraction,
    Message,
} from "discord.js";

export class GuildOnly extends AllFlowsPrecondition {
    public override messageRun(message: Message) {
        return this.checkGuild(message.guildId);
    }

    public override chatInputRun(interaction: ChatInputCommandInteraction) {
        return this.checkGuild(interaction.guildId);
    }

    public override contextMenuRun(interaction: ContextMenuCommandInteraction) {
        return this.checkGuild(interaction.guildId);
    }

    private checkGuild(guildId: string | null) {
        return guildId !== null
            ? this.ok()
            : this.error({
                message: "This command can only be used in a guild!",
            });
    }
}

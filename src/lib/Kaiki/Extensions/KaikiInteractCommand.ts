import { ApplicationCommandRegistry, Args } from "@sapphire/framework";
import {
    ChatInputCommandInteraction,
    InteractionResponse,
    Message,
} from "discord.js";
import KaikiCommand from "../KaikiCommand";
import { ImageAPIResponse, ImageAPISource } from "../../APIs/Common/Types";

export default abstract class KaikiInteractCommand extends KaikiCommand {

    public abstract commandRun<Source extends ImageAPISource>(
        source: Source,
        args?: Args
    ): Promise<ImageAPIResponse<Source>>;

    public override messageRun(message: Message, args: Args): Promise<Message> {
        return this.commandRun(message, args);
    }

    public override chatInputRun(
        interaction: ChatInputCommandInteraction
    ): Promise<InteractionResponse> {
        
        return this.commandRun(interaction);
    }

    public override registerApplicationCommands(registry: ApplicationCommandRegistry) {
        registry.registerChatInputCommand((builder) =>
            builder
                .setName(this.name)
                .addUserOption((option) =>
                    option
                        .setName("user")
                        .setDescription("The user to interact with.")
                        .setRequired(false)
                )
                .setDescription(this.description)
        );
    }
}

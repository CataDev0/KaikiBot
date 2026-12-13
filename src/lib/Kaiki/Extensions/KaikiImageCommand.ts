import { ApplicationCommandRegistry } from "@sapphire/framework";
import {
    ChatInputCommandInteraction,
    InteractionResponse,
    Message,
} from "discord.js";
import type { ImageAPIResponse, ImageAPISource } from "../../APIs/Common/Types";
import KaikiCommand from "../KaikiCommand";

/* KaikiImageCommand  
* This is an abstract class intended to shortcut-
* the process of converting image commands to slash commands.
* Technically works with any commands that do not require arguments.
*
* Implement only the {commandRun} method, which will be called by both messageRun and chatInputRun.
*/
export default abstract class KaikiImageCommand extends KaikiCommand {
    // Implement only one method while
    // messageRun and chatInputRun keep their exact Message/InteractionResponse
    // return types.
    public abstract commandRun<Source extends ImageAPISource>(
        source: Source
    ): Promise<ImageAPIResponse<Source>>;

    public override messageRun(message: Message): Promise<Message> {
        return this.commandRun(message);
    }

    public override chatInputRun(
        interaction: ChatInputCommandInteraction
    ): Promise<InteractionResponse> {
        return this.commandRun(interaction);
    }

    public override registerApplicationCommands(registry: ApplicationCommandRegistry) {
        registry.registerChatInputCommand((builder) =>
            builder.setName(this.name).setDescription(this.description)
        );
    }
}

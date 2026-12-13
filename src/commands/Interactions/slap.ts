import { ApplyOptions } from "@sapphire/decorators";
import { Args } from "@sapphire/framework";
import { ChatInputCommandInteraction, Message, User } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { APIs } from "../../lib/APIs/NekosBest";
import KaikiInteractCommand from "../../lib/Kaiki/Extensions/KaikiInteractCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "slap",
    description: "Slap someone who's being stupid",
    usage: ["", "@dreb"],
    typing: true,
})
export default class Slap extends KaikiInteractCommand {
    public async commandRun<Source extends Message | ChatInputCommandInteraction>(message: Source, args?: Args) {
        return this.client.imageAPIs.NekosBest.sendImageAPIRequest(
            message,
            APIs.slap,
            args 
                ? await args.rest("member").catch(() => null) 
                : (message as ChatInputCommandInteraction).options.getUser("user") as User | null
        );
    }
}

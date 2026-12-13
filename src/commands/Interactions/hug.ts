import { Args } from "@sapphire/framework";
import { ChatInputCommandInteraction, Message, User } from "discord.js";
import { ApplyOptions } from "@sapphire/decorators";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { APIs } from "../../lib/APIs/NekosBest";
import KaikiInteractCommand from "../../lib/Kaiki/Extensions/KaikiInteractCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "hug",
    description: "Hug a homie",
    usage: ["", "@drev"],
    typing: true,
})
export default class HugCommand extends KaikiInteractCommand {
    public async commandRun<Source extends Message | ChatInputCommandInteraction>(message: Source, args?: Args) {
        return this.client.imageAPIs.NekosBest.sendImageAPIRequest(
            message,
            APIs.hug,
            args 
                ? await args.rest("member").catch(() => null) 
                : (message as ChatInputCommandInteraction).options.getUser("user") as User | null
            
        );
    }
}

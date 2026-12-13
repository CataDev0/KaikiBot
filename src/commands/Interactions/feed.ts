import { ApplyOptions } from "@sapphire/decorators";
import { Args } from "@sapphire/framework";
import { ChatInputCommandInteraction, Message, User } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { EndpointSignatures } from "../../lib/APIs/PurrBot";
import KaikiInteractCommand from "../../lib/Kaiki/Extensions/KaikiInteractCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "feed",
    description: "When you need to feed someone...?",
    usage: [""],
    typing: true,
})
export default class Feed extends KaikiInteractCommand {
    public async commandRun<Source extends Message | ChatInputCommandInteraction>(message: Source, args?: Args) {
        return this.client.imageAPIs.PurrBot.sendImageAPIRequest(
            message,
            EndpointSignatures.feed,
            args 
                ? await args.rest("member").catch(() => null) 
                : (message as ChatInputCommandInteraction).options.getUser("user") as User | null
 
        );
    }
}

import { ApplyOptions } from "@sapphire/decorators";
import { ChatInputCommandInteraction, Message } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { EndpointSignatures } from "../../lib/APIs/PurrBot";
import KaikiImageCommand from "../../lib/Kaiki/Extensions/KaikiImageCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "blush",
    description: "O//////O",
    usage: [""],
    typing: true,
})
export default class Blush extends KaikiImageCommand {
    public async commandRun<Source extends Message | ChatInputCommandInteraction>(message: Source) {
        return this.client.imageAPIs.PurrBot.sendImageAPIRequest(
            message,
            EndpointSignatures.blush
        );
    }
}

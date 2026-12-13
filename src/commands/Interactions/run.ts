import { ApplyOptions } from "@sapphire/decorators";
import { ChatInputCommandInteraction, Message } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { EndPointSignatures } from "../../lib/APIs/KawaiiAPI";
import KaikiImageCommand from "../../lib/Kaiki/Extensions/KaikiImageCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "run",
    description: "Gotta go fast~",
    usage: [""],
    typing: true,
})
export default class RunCommand extends KaikiImageCommand {
    public async commandRun<Source extends Message | ChatInputCommandInteraction>(message: Source) {
        return this.client.imageAPIs.KawaiiAPI.sendImageAPIRequest(
            message,
            EndPointSignatures.run
        );
    }
}

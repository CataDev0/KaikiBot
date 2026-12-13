import { ApplyOptions } from "@sapphire/decorators";
import { ChatInputCommandInteraction, Message } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { EndPointSignatures } from "../../lib/APIs/WaifuCataMoe";
import KaikiImageCommand from "../../lib/Kaiki/Extensions/KaikiImageCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "marin",
    description: "Returns an image of Marin Kitagawa",
    usage: [""],
    typing: true,
    enabled: true,
})
export default class Marin extends KaikiImageCommand {
    public override commandRun<
            Source extends Message | ChatInputCommandInteraction
        >(source: Source) {
        return this.client.imageAPIs.WaifuCataMoe.sendImageAPIRequest(
            source,
            EndPointSignatures.MarinKitagawa
        );
    }
}

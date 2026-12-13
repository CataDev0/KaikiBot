import { ApplyOptions } from "@sapphire/decorators";
import { ChatInputCommandInteraction, Message } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { EndPointSignatures } from "../../lib/APIs/WaifuCataMoe";
import KaikiImageCommand from "../../lib/Kaiki/Extensions/KaikiImageCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "rem",
    description: "Returns Rem pictures.",
    usage: [""],
    typing: true,
})
export default class Rem extends KaikiImageCommand {
    public override commandRun<
            Source extends Message | ChatInputCommandInteraction
        >(source: Source) {
        return this.client.imageAPIs.WaifuCataMoe.sendImageAPIRequest(
            source,
            EndPointSignatures.Rem
        );
    }
}

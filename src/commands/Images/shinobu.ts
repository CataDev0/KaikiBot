import { ApplyOptions } from "@sapphire/decorators";
import { ChatInputCommandInteraction, Message } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { APIs } from "../../lib/APIs/NekosBest";
import KaikiImageCommand from "../../lib/Kaiki/Extensions/KaikiImageCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "shinobu",
    description: "Spawn a shinobu picture",
    usage: [""],
    typing: true,
})
export default class Shinobu extends KaikiImageCommand {
    public override commandRun<
            Source extends Message | ChatInputCommandInteraction
        >(source: Source) {
        return this.client.imageAPIs.NekosBest.sendImageAPIRequest(
            source,
            APIs.shinobu
        );
    }
}

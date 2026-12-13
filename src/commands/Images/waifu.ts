import { ApplyOptions } from "@sapphire/decorators";
import { ChatInputCommandInteraction, Message } from "discord.js";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import { APIs } from "../../lib/APIs/NekosBest";
import KaikiImageCommand from "../../lib/Kaiki/Extensions/KaikiImageCommand";

@ApplyOptions<KaikiCommandOptions>({
    name: "waifu",
    description: "Spawn a waifu picture",
    usage: [""],
    typing: true,
})
export default class Waifu extends KaikiImageCommand {
    public override commandRun<
        Source extends Message | ChatInputCommandInteraction
    >(source: Source) {
        return this.client.imageAPIs.NekosBest.sendImageAPIRequest(
            source,
            APIs.waifu
        );
    }
}

import { ApplyOptions } from "@sapphire/decorators";
import { Events, Listener, ListenerOptions } from "@sapphire/framework";
import { Message } from "discord.js";
import KaikiCache from "../services/KaikiCache";
import { DadBot } from "../lib/DadBot";
import Emotes from "../lib/Emotes/Emotes";

@ApplyOptions<ListenerOptions>({
    event: Events.NonPrefixedMessage,
})
export default class NonPrefixedMessage extends Listener {
    public async run(message: Message) {
        if (!message.inGuild()) return;
        if (message.author.bot || message.system) return;
         
        let promise;

        if (!message.client.cache.emojiReactCache.has(message.guildId)) {
            promise = KaikiCache.populateERCache(message);
        }

        await Promise.all([
            promise,
            DadBot.run(message),
            Emotes.countEmotes(message),
            message.client.cache.emoteReact(message),
            message.client.linkFixService.checkRun(message)
        ]);
    }
}

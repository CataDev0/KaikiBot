import {
    ChatInputCommandErrorPayload,
    Events,
    Listener,
    ListenerOptions,
} from "@sapphire/framework";
import ArgumentErrorRun from "../lib/Errors/ArgumentErrorRun";
import { ApplyOptions } from "@sapphire/decorators";

@ApplyOptions<ListenerOptions>({
    event: Events.ChatInputCommandError,
})
export default class ChatInputCommandError extends Listener {
    // Ran when precondition check blocks a command
    public async run(error: Error, payload: ChatInputCommandErrorPayload): Promise<void> {
        await ArgumentErrorRun(error, payload);
    }
}

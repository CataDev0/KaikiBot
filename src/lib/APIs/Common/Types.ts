import type { ChatInputCommandInteraction, InteractionResponse, Message } from "discord.js";
import InteractionsImageData from "../../Interfaces/Common/InteractionsImageData";
import KawaiiAPI from "../KawaiiAPI";
import NekosLife from "../nekos.life";
import PurrBot from "../PurrBot";
import WaifuCataMoe from "../WaifuCataMoe";
import NekosBest from "../NekosBest";

/**
 * The Discord contexts an image API request can originate from.
 */
export type ImageAPISource = Message | ChatInputCommandInteraction;

/**
 * The response type matching the context the request originated from.
 */
export type ImageAPIResponse<Source extends ImageAPISource> =
    Source extends Message ? Message : InteractionResponse;

export type ImageAPIEndPointTypes<T extends string> = {
	[index in T]: InteractionsImageData;
};

export interface ImageAPIOptions<T extends string> {
	endPointData: ImageAPIEndPointTypes<T>;
	url: (endPoint: T, nsfw?: boolean) => string;
	objectIndex: string | string[];
	token?: string | undefined;
}

export type ClientImageAPIs = {
	KawaiiAPI: KawaiiAPI;
	NekosLife: NekosLife;
	PurrBot: PurrBot;
	WaifuCataMoe: WaifuCataMoe;
	NekosBest: NekosBest;
};

export type APIs = keyof ClientImageAPIs;


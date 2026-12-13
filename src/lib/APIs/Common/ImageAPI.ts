import { GuildMember, InteractionResponse, Message, User } from "discord.js";
import APIProcessor from "../APIProcessor";
import type {
    ImageAPIEndPointTypes,
    ImageAPIOptions,
    ImageAPIResponse,
    ImageAPISource,
} from "./Types";

export default class ImageAPI<FullEndpointType extends string> {
    readonly objectIndex: string | string[];
    readonly endPoints: ImageAPIEndPointTypes<FullEndpointType>;
    readonly token: string | undefined;
    readonly url: (endPoint: FullEndpointType, nsfw?: boolean) => string;

    constructor(imageAPIData: ImageAPIOptions<FullEndpointType>) {
        this.endPoints = imageAPIData.endPointData;
        this.token = imageAPIData.token;
        this.url = imageAPIData.url;
        this.objectIndex = imageAPIData.objectIndex;
    }

    public async sendImageAPIRequest<
        EndPoint extends FullEndpointType,
        Source extends ImageAPISource
    >(
        source: Source,
        endPoint: EndPoint,
        mention?: GuildMember | User | null,
        nsfw = false
    ): Promise<ImageAPIResponse<Source>> {
        const embed = await APIProcessor.processImageAPIRequest(
            source,
            this.url(endPoint, nsfw),
            this.endPoints[endPoint],
            this.objectIndex,
            mention
        );

        const response: Message | InteractionResponse =
            source instanceof Message
                ? await source.reply({ embeds: [embed] })
                : await source.reply({ embeds: [embed] });

        // TypeScript cannot correlate the narrowed branch with the
        // conditional return type, so a single cast is required here.
        return response as ImageAPIResponse<Source>;
    }
}

import {
    ChatInputCommandInteraction,
    EmbedBuilder,
    Guild,
    GuildMember,
    Message,
    RGBTuple,
} from "discord.js";
import Constants from "../struct/Constants";
import { ConvertToColorResolvable } from "../lib/Color";
import { ClientImageAPIs } from "../lib/APIs/Common/Types";
import { Webserver } from "../services/Webserver";
import { PrismaClient } from "@prisma/client";
import AnniversaryRolesService from "../services/AnniversaryRolesService";
import DiscordBotListService from "../services/DiscordBotListService";
import HentaiService from "../services/HentaiService";
import KaikiCache from "../services/KaikiCache";
import { MoneyService } from "../services/MoneyService";
import { MusicService } from "../services/MusicService";
import Database from "../struct/db/Database";
import DatabaseProvider from "../struct/db/DatabaseProvider";
import PackageJSON from "../lib/Interfaces/Common/PackageJSON";

declare module "discord.js" {
    export interface Client {
        imageAPIs: ClientImageAPIs;
        webListener: Webserver;
        anniversaryService: AnniversaryRolesService;
        botSettings: DatabaseProvider;
        cache: KaikiCache;
        dadBotChannels: DatabaseProvider;
        guildsDb: DatabaseProvider;
        money: MoneyService;
        orm: PrismaClient;
        db: Database;
        owner: User;
        package: PackageJSON;
        hentaiService: HentaiService;
        dblService?: DiscordBotListService;
        musicService?: MusicService;
        
        startLoops(): Promise<void>;
    }

	export interface Guild {
		isDadBotEnabledInGuildOnly(): boolean;
	}

	export interface GuildMember {
		hasExcludedRole(): boolean;
	}

	export interface Message<InGuild extends boolean = boolean> {
		getMemberColorAsync(member?: GuildMember): Promise<ColorResolvable>;

		isDadEnabledGuild(): boolean;
	}

	export interface EmbedBuilder {
		withOkColor(): this;
		withOkColor(m: Message): this;
		withOkColor(m: Guild): this;
		withOkColor(m: ChatInputCommandInteraction): this;
		withOkColor(m?: Message | Guild | ChatInputCommandInteraction): this;

		withErrorColor(): this;
		withErrorColor(m: Message): this;
		withErrorColor(m: Guild): this;
		withErrorColor(m: ChatInputCommandInteraction): this;
		withErrorColor(m?: Message | Guild | ChatInputCommandInteraction): this;
	}
}

GuildMember.prototype.hasExcludedRole = function () {
    const roleId = this.guild.client.guildsDb.get(
        this.guild.id,
        "ExcludeRole",
        undefined
    );

    return !!(roleId && this.roles.cache.has(String(roleId)));
};

Guild.prototype.isDadBotEnabledInGuildOnly = function () {
    return !!(this && this.client.guildsDb.get(this.id, "DadBot", false));
};

/** 
 * Checks if DadBot is enabled in the Guild and Channel of the message
*/
Message.prototype.isDadEnabledGuild = function () {
    if (!this.inGuild()) return false;

    if (!this.guild.isDadBotEnabledInGuildOnly()) return false;

    // Return true when value is undefined
    return !this.client.dadBotChannels.items.get(this.channelId);
};

function withErrorColor(this: EmbedBuilder): EmbedBuilder;
function withErrorColor(this: EmbedBuilder, m: Message): EmbedBuilder;
function withErrorColor(this: EmbedBuilder, m: Guild): EmbedBuilder;
function withErrorColor(this: EmbedBuilder, m: ChatInputCommandInteraction): EmbedBuilder;
function withErrorColor(this: EmbedBuilder, m: Message | Guild | ChatInputCommandInteraction): EmbedBuilder;
function withErrorColor(
    this: EmbedBuilder,
    messageOrGuild?: Message | Guild | ChatInputCommandInteraction
): EmbedBuilder {
    if (messageOrGuild) {
        if (messageOrGuild instanceof Message && messageOrGuild.inGuild()) {
            const color = <string | RGBTuple> messageOrGuild.client.guildsDb.get(
                messageOrGuild.guildId,
                "ErrorColor",
                Constants.errorColor
            );

            return this.setColor(ConvertToColorResolvable(color));
        } else if (messageOrGuild instanceof ChatInputCommandInteraction && messageOrGuild.inGuild()) {
            const color = <string | RGBTuple> messageOrGuild.client.guildsDb.get(
                messageOrGuild.guildId!,
                "ErrorColor",
                Constants.errorColor
            );

            return this.setColor(ConvertToColorResolvable(color));
        } else if (messageOrGuild instanceof Guild) {
            const color = <string | RGBTuple> messageOrGuild.client.guildsDb.get(
                messageOrGuild.id,
                "ErrorColor",
                Constants.errorColor
            );

            return this.setColor(ConvertToColorResolvable(color));
        }
    }

    return this.setColor(Constants.errorColor);
}

EmbedBuilder.prototype.withErrorColor = withErrorColor;

function withOkColor(this: EmbedBuilder): EmbedBuilder;
function withOkColor(this: EmbedBuilder, m: Message): EmbedBuilder;
function withOkColor(this: EmbedBuilder, m: Guild): EmbedBuilder;
function withOkColor(this: EmbedBuilder, m: ChatInputCommandInteraction): EmbedBuilder;
function withOkColor(this: EmbedBuilder, m: Message | Guild | ChatInputCommandInteraction): EmbedBuilder;
function withOkColor(
    this: EmbedBuilder,
    messageOrGuild?: Message | Guild | ChatInputCommandInteraction
): EmbedBuilder {
    if (messageOrGuild) {
        if (messageOrGuild instanceof Message && messageOrGuild.inGuild()) {
            const color = <string | RGBTuple> messageOrGuild.client.guildsDb.get(
                messageOrGuild.guildId,
                "OkColor",
                Constants.okColor
            );

            return this.setColor(ConvertToColorResolvable(color));
        } else if (messageOrGuild instanceof ChatInputCommandInteraction && messageOrGuild.inGuild()) {
            const color = <string | RGBTuple> messageOrGuild.client.guildsDb.get(
                messageOrGuild.guildId!,
                "OkColor",
                Constants.okColor
            );

            return this.setColor(ConvertToColorResolvable(color));
        } else if (messageOrGuild instanceof Guild) {
            const color = <string | RGBTuple> messageOrGuild.client.guildsDb.get(
                messageOrGuild.id,
                "OkColor",
                Constants.okColor
            );

            return this.setColor(ConvertToColorResolvable(color));
        }
    }

    return this.setColor(Constants.okColor);
}

EmbedBuilder.prototype.withOkColor = withOkColor;

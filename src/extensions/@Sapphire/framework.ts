import { Guild, User } from "discord.js";
import { ValidActivities } from "../../commands/Owner only/setActivity";
import { JSONToMessageOptions } from "../../lib/GreetHandler";
import HentaiService, { HentaiTypes } from "../../services/HentaiService";
import KaikiCommand from "../../lib/Kaiki/KaikiCommand";
import { KaikiColor } from "../../lib/Types/KaikiColor";
import { Categories } from "../../lib/Types/Miscellaneous";
import { Sides } from "../../commands/Gambling/betflip";
import { PrismaClient } from "@prisma/client";
import { ClientImageAPIs } from "../../lib/APIs/Common/Types";
import PackageJSON from "../../lib/Interfaces/Common/PackageJSON";
import AnniversaryRolesService from "../../services/AnniversaryRolesService";
import DiscordBotListService from "../../services/DiscordBotListService";
import KaikiCache from "../../services/KaikiCache";
import { MoneyService } from "../../services/MoneyService";
import { MusicService } from "../../services/MusicService";
import { Webserver } from "../../services/Webserver";
import Database from "../../struct/db/Database";
import DatabaseProvider from "../../struct/db/DatabaseProvider";

declare module "@sapphire/framework" {
	interface Preconditions {
		GuildOnly: never;
		OwnerOnly: never;
	}

	interface ArgType {
		activityType: ValidActivities;
		category: Categories;
		command: KaikiCommand;
		guild: Guild;
		kaikiCoin: Sides;
		kaikiColor: KaikiColor;
		kaikiHentai: HentaiTypes;
		kaikiMoney: bigint;
		welcomeGoodbyeMessage: JSONToMessageOptions;
	}

	interface SapphireClient {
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

	interface CommandStore {
		get<K extends string>(key: K): KaikiCommand | undefined;
		get(key: string): KaikiCommand | undefined;
	}
}

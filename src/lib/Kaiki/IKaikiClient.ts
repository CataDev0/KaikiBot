import { PrismaClient } from "@prisma/client";
import { User } from "discord.js";
import KaikiCache from "../../services/KaikiCache";
import Database from "../../struct/db/Database";
import DatabaseProvider from "../../struct/db/DatabaseProvider";
import AnniversaryRolesService from "../../services/AnniversaryRolesService";
import HentaiService from "../../services/HentaiService";
import PackageJSON from "../Interfaces/Common/PackageJSON";
import { MoneyService } from "../../services/MoneyService";
import { MusicService } from "../../services/MusicService";
import { SapphireClient } from "@sapphire/framework";

export default interface IKaikiClient<Ready extends boolean> extends SapphireClient<Ready> {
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
	musicService?: MusicService;
}

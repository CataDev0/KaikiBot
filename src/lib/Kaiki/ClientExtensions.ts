import { PrismaClient } from "@prisma/client";
import { User } from "discord.js";
import AnniversaryRolesService from "../../services/AnniversaryRolesService";
import DiscordBotListService from "../../services/DiscordBotListService";
import HentaiService from "../../services/HentaiService";
import KaikiCache from "../../services/KaikiCache";
import { MoneyService } from "../../services/MoneyService";
import { MusicService } from "../../services/MusicService";
import { Webserver } from "../../services/Webserver";
import Database from "../../struct/db/Database";
import DatabaseProvider from "../../struct/db/DatabaseProvider";
import { ClientImageAPIs } from "../APIs/Common/Types";
import PackageJSON from "../Interfaces/Common/PackageJSON";
import LinkFixService from "../../services/LinkFixService";

export default abstract class ClientExtensions {
    public imageAPIs!: ClientImageAPIs;
    public webListener!: Webserver;
    public anniversaryService!: AnniversaryRolesService;
    public botSettings!: DatabaseProvider;
    public cache!: KaikiCache;
    public dadBotChannels!: DatabaseProvider;
    public guildsDb!: DatabaseProvider;
    public money!: MoneyService;
    public orm!: PrismaClient;
    public db!: Database;
    public owner!: User;
    public package!: PackageJSON;
    public hentaiService!: HentaiService;
    public dblService?: DiscordBotListService;
    public musicService?: MusicService;
    public linkFixService!: LinkFixService;

    public startLoops = async (): Promise<void> => {
        throw new Error("Method not implemented.");
    }
}
import { LoaderStrategy } from "@sapphire/pieces";
import KaikiCommand from "./KaikiCommand";
import { basename, extname } from "path";
import { EndPointSignatures } from "../APIs/KawaiiAPI";
import { container } from "@sapphire/framework";
import { execSync } from "child_process";
import NeofetchCommand from "../../commands/Fun/neofetch";
import { MusicService } from "../../services/MusicService";


export default class KaikiStrategy extends LoaderStrategy<KaikiCommand> {
    private doNotLoad: string[];
    private musicDepsAvailable?: boolean;
    
    constructor() {
        super();

        this.doNotLoad = [];
        this.checkOptionalCommands();
    }

    private runCheck(input: { group: string, commands: string[] }, check: () => boolean, hint?: string) {
        if (!check()) {
            this.doNotLoad.push(...input.commands);
            container.logger.warn(
                `Dependency check failed for ${input.group}. Commands in this group will be disabled. ${hint ? `[${hint}]` : ""}`
            );
        }
    }

    /**
     * Check depencies required for optional commands
     * Disables loading commands with missing dependencies.
     */
    private checkOptionalCommands() {
        this.runCheck({ group: "KawaiiAPI", commands: Object.values(EndPointSignatures) }, () => {
            return !!process.env.KAWAIIKEY && process.env.KAWAIIKEY !== "[YOUR_OPTIONAL_KAWAII_KEY]";
        }, "Kawaii API Key");

        this.runCheck({ group: "OpenWeatherMap", commands: ["weather", "forecast"] }, () => {
            return !!process.env.OPENWEATHERMAP_API_KEY && process.env.OPENWEATHERMAP_API_KEY !== "[YOUR_OPTIONAL_OPENWEATHERMAP_KEY]";
        }, "OpenWeatherMap API Key");

        this.runCheck({ group: "Neofetch", commands: ["neofetch"] }, () => {
            try {
                execSync("command -v fastfetch >/dev/null 2>&1");
                NeofetchCommand.usingFastFetch = true;
                return true;
            } catch {
                try {
                    execSync("command -v neofetch >/dev/null 2>&1");
                    NeofetchCommand.usingFastFetch = false;
                    return true;
                } catch {
                    return false;
                }
            }
        }, "Neofetch or Fastfetch package");

        this.runCheck({ group: "ImageMagick", commands: ["magicwarp"] }, () => {
            try {
                execSync("command -v convert >/dev/null 2>&1");
                return true;
            } catch {
                return false;
            }
        }, "ImageMagick (convert) package");

        this.runCheck({ group: "MusicService", commands: ["play", "skip", "queue", "stop"] }, this.checkMusicDependencies.bind(this), "yt-dlp and @discordjs/voice packages");
    }
    
    filter(path: string) {
        const extension = extname(path);
        if (!this.supportedExtensions.includes(extension)) return null;
        if (path.endsWith(".d.ts")) return null;
        const name = basename(path, extension);
        if (name === "" || name.startsWith("_")) return null;

        if (this.doNotLoad.includes(name)) return null;

        return { extension, name, path };
    }

    private checkMusicDependencies(): boolean {
        if (this.musicDepsAvailable !== undefined) return this.musicDepsAvailable;
        const musicDisabled = (process.env.DISABLE_MUSIC?.toLowerCase() === "true");

        try {
            execSync("command -v yt-dlp >/dev/null 2>&1");
        } catch {
            return (this.musicDepsAvailable = false);
        }

        try {
            require.resolve("@discordjs/voice");
            this.musicDepsAvailable = true;
        } catch {
            return (this.musicDepsAvailable = false);
        }
        const musicEnabled = this.musicDepsAvailable && !musicDisabled;

        if (musicEnabled) {
            container.client.musicService = new MusicService();
        }

        return musicEnabled;
    }
}
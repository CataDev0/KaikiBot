import { ApplyOptions } from "@sapphire/decorators";
import { ApplicationCommandRegistry, Args } from "@sapphire/framework";
import {
    ActionRowBuilder,
    ChatInputCommandInteraction,
    Collection,
    ComponentType,
    EmbedBuilder,
    InteractionResponse,
    Message,
    StringSelectMenuBuilder,
    StringSelectMenuOptionBuilder,
} from "discord.js";
import images from "../../data/images.json";
import ArgumentError from "../../lib/Errors/ArgumentError";
import KaikiCommandOptions from "../../lib/Interfaces/Kaiki/KaikiCommandOptions";
import KaikiCommand from "../../lib/Kaiki/KaikiCommand";
import Constants from "../../struct/Constants";

@ApplyOptions<KaikiCommandOptions>({
    name: "commands",
    aliases: ["cmds", "cmdlist"],
    description: "Shows categories, or commands if provided with a category.",
    usage: ["", "admin"],
})
export default class CommandsList extends KaikiCommand {
    static ignoredCategories = ["default", "Etc"];

    public async messageRun(message: Message, args: Args) {
        return this.commandlogic(message, args);
    }

    public async chatInputRun(interaction: ChatInputCommandInteraction) {
        const interactionResponse = interaction.options.getString("category", false);
        return this.commandlogic(interaction, interactionResponse);
    }

    public override registerApplicationCommands(registry: ApplicationCommandRegistry) {
        registry.registerChatInputCommand((builder) =>
            builder
                .setName("commands")
                .setDescription("Shows categories, or commands if provided with a category.")
                .addStringOption((option) =>
                    option
                        .setName("category")
                        .setDescription("Optional: The category to get commands for")
                        .setChoices(
                            ...this.store.categories
                                .filter((cat) => !CommandsList.ignoredCategories.includes(cat))
                                .sort()
                                .map((cat) => ({
                                    name: cat,
                                    value: cat,
                                }))
                        )
                        .setRequired(false)
                )
        );
    }

    private mapCommands = (commands: Collection<string, KaikiCommand>) =>
        commands
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((cmd) => {
                const arr = Array.from(cmd.aliases).filter(Boolean);
                arr.unshift(cmd.name);

                return arr.length === 1
                    ? `[\`${arr.join()}\`]`
                    : `[\`${arr
                        .sort(
                            (a, b) =>
                                b.length - a.length || a.localeCompare(b)
                        )
                        .join("`, `")}\`]`;
            })
            .join("\n");

    private addMinorCategories(emb: EmbedBuilder, cmds: Collection<string, KaikiCommand>) {
        const filtered = cmds.filter((cmd) => cmd.minorCategory !== undefined);
        const uniqueCategories = Array.from(new Set(filtered.map((cmd) => cmd.minorCategory)))
            .filter((c): c is string => c !== undefined);

        const sortedCategories = uniqueCategories.sort((a, b) => {
            const aSize = filtered.filter((c) => c.minorCategory === a).size;
            const bSize = filtered.filter((c) => c.minorCategory === b).size;
            return bSize - aSize || a.localeCompare(b);
        });

        for (const minorCategory of sortedCategories) {
            const minorCmds = filtered.filter((c) => c.minorCategory === minorCategory);
            emb.addFields([
                {
                    name: minorCategory,
                    value: this.mapCommands(minorCmds) || "Empty",
                    inline: true,
                },
            ]);
        }
        return emb;
    }

    private categoryReply(message: Message | ChatInputCommandInteraction, category: string) {
        if (!this.store.categories.includes(category)) {
            throw new ArgumentError("Provided category couldn't be found!");
        }

        const cmds = this.store.filter(
            (c) => c.category === category
        ) as unknown as Collection<string, KaikiCommand>;

        const emb = new EmbedBuilder()
            .setTitle(`Commands in ${category}`)
            .setDescription(
                this.mapCommands(
                    cmds.filter((cmd) => cmd.minorCategory === undefined)
                ) || "Empty"
            )
            .withOkColor(message);

        this.addMinorCategories(emb, cmds);

        return message.reply({
            embeds: [emb],
        });
    }

    private categoriesEmbed = async (
        message: Message | ChatInputCommandInteraction,
        prefix: string,
        { name, version, repository } = this.client.package
    ) =>
        new EmbedBuilder({
            title: "Command categories",
            description: `\`${prefix}cmds <category>\` returns all commands in the category.`,
            author: {
                name: `${name} v${version}`,
                url: repository.url,
                iconURL: message instanceof Message
                    ? message.author.displayAvatarURL()
                    : message.user.displayAvatarURL(),
            },
            thumbnail: {
                url: images.utility.commands.notebook,
            },
        }).withOkColor(message);

    private async handleComponentReply(
        message: Message | InteractionResponse,
        userId: string,
        timestamp: string,
        emb: EmbedBuilder
    ) {
        const promise = await message
            .awaitMessageComponent({
                time: 60000,
                componentType: ComponentType.StringSelect,
                filter: (i) => {
                    i.deferUpdate();
                    return i.customId === timestamp && i.user.id === userId;
                },
            })
            .catch(async () => {
                await message.edit({
                    components: [],
                });
            });

        if (promise) {
            const category = this.store.categories.find(
                (c) => c === promise.values[0]
            );

            if (!category)
                throw new ArgumentError("Provided category couldn't be found!");

            const cmds = this.store.filter(
                (c) => c.category === category
            ) as unknown as Collection<string, KaikiCommand>;

            emb.setTitle(category).setDescription(
                this.mapCommands(
                    cmds.filter((cmd) => cmd.minorCategory === undefined)
                ) || "Empty"
            );

            emb.setThumbnail(null);
            emb.setFields([]);

            this.addMinorCategories(emb, cmds);

            await message.edit({
                embeds: [emb],
                components: [],
            });
        }
    }

    private async commandlogic(message: Message | ChatInputCommandInteraction, args: Args | string | null) {

        const filteredCategories = this.store.categories.filter(
            (cat) => !CommandsList.ignoredCategories.includes(cat)
        );

        if (args === null || (args as Args).finished) {
            const timestamp = Date.now().toString();

            const component =
                new ActionRowBuilder<StringSelectMenuBuilder>().setComponents(
                    new StringSelectMenuBuilder()
                        .setCustomId(timestamp)
                        .setOptions(
                            filteredCategories.sort().map(
                                (cat) =>
                                    new StringSelectMenuOptionBuilder({
                                        value: cat,
                                        label: cat,
                                        description: cat,
                                    })
                            )
                        )
                );

            const embed = await this.categoriesEmbed(
                message,
                await this.client.fetchPrefix(message)
            );

            // Add every category as embed fields
            for (const cat of filteredCategories) {
                embed.addFields([
                    {
                        name: `${cat} [${this.store.filter((cmd) => cmd.category === cat).size}]`,
                        value: `${Constants.categories[cat] || "N/A"}`,
                        inline: true,
                    },
                ]);
            }

            const interactionMessage = await message.reply({
                embeds: [embed],
                components: [component],
            });

            return this.handleComponentReply(
                interactionMessage,
                message instanceof Message
                    ? message.author.id
                    : message.user.id,
                timestamp,
                embed
            );
        }

        let category: string | null = null;
        if (typeof args === "string") {
            category = args;
        } else {
            category = await args.pick("category").catch(() => null);
        }

        // Return commands in the provided category
        if (category) {
            return this.categoryReply(message, category);
        }
    }
}

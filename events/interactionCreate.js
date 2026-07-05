const { EmbedBuilder } = require("discord.js");

module.exports = (client) => {
    client.on("interactionCreate", async (interaction) => {
        if (!interaction.isChatInputCommand()) return;

        // /help
        if (interaction.commandName === "help") {

            const embed = new EmbedBuilder()
                .setColor("#5865F2")
                .setTitle("📚 RandiBot Help")
                .setDescription("🤡 **Welcome to the chaos!** Here's what I can do.")
                .addFields(
                    {
                        name: "🛠️ Utility",
                        value:
                            "`/help` - Show this menu\n" +
                            "`/info` - About RandiBot\n" +
                            "`/ping` - Check bot latency"
                    },
                    {
                        name: "👤 User",
                        value:
                            "`/avatar [user]` - View a user's avatar\n" +
                            "`/userinfo [user]` - Show user information"
                    },
                    {
                        name: "🏠 Server",
                        value:
                            "`/serverinfo` - Show server information"
                    },
                    {
                        name: "🎉 Fun",
                        value:
                            "`/coinflip` - Flip a coin\n" +
                            "`/joke` - Random online joke\n" +
                            "`/randify [user]` - 🤡 Randify someone"
                    }
                )
                .setFooter({
                    text: "Made with ❤️ by Subu"
                })
                .setTimestamp();

            return interaction.reply({
                embeds: [embed]
            });
        }

        // /info
        if (interaction.commandName === "info") {
            return interaction.reply(
                "🤖 **RandiBot**\n\n" +
                "Created by **Subu** 💙\n\n" +
                "RandiBot is a fun Discord bot packed with utility commands, memes, and a little bit of chaos. 🤡\n\n" +
                "Use **/help** to see everything I can do!"
            );
        }

        // Other commands
        console.log("Command used:", interaction.commandName);

        const command = client.commands?.get(interaction.commandName);
        if (!command) return;

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(error);

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply("❌ Error running command.");
            } else {
                await interaction.reply({
                    content: "❌ Error running command.",
                    ephemeral: true
                });
            }
        }
    });
};
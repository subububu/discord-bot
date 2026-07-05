const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "sayembed",
    description: "Owner only",

    async execute(interaction) {

        if (interaction.user.id !== process.env.OWNER_ID) {
            return interaction.reply({
                content: "❌ You can't use this command.",
                ephemeral: true
            });
        }

        const title = interaction.options.getString("title");
        const description = interaction.options.getString("description");

        const embed = new EmbedBuilder()
            .setColor("#5865F2")
            .setTitle(title)
            .setDescription(description)
            .setTimestamp();

        await interaction.reply({
            content: "✅ Embed sent!",
            ephemeral: true
        });

        await interaction.channel.send({
            embeds: [embed]
        });
    }
};
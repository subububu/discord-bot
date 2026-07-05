const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "serverinfo",
    description: "Shows information about the server",

    async execute(interaction) {

        const { guild } = interaction;

        const embed = new EmbedBuilder()
            .setColor("#57F287")
            .setTitle(`📖 ${guild.name}`)
            .setThumbnail(guild.iconURL({ dynamic: true, size: 1024 }))
            .addFields(
                {
                    name: "👑 Owner",
                    value: `<@${guild.ownerId}>`,
                    inline: true
                },
                {
                    name: "👥 Members",
                    value: guild.memberCount.toString(),
                    inline: true
                },
                {
                    name: "🆔 Server ID",
                    value: guild.id,
                    inline: false
                },
                {
                    name: "💬 Channels",
                    value: guild.channels.cache.size.toString(),
                    inline: true
                },
                {
                    name: "😀 Emojis",
                    value: guild.emojis.cache.size.toString(),
                    inline: true
                },
                {
                    name: "🎭 Roles",
                    value: guild.roles.cache.size.toString(),
                    inline: true
                },
                {
                    name: "📅 Created",
                    value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:F>`
                }
            )
            .setFooter({
                text: `Requested by ${interaction.user.username}`
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed]
        });

    }
};
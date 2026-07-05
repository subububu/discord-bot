const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "userinfo",
    description: "Shows information about a user",

    async execute(interaction) {
        const member =
            interaction.options.getMember("user") || interaction.member;

        const user = member.user;

        const highestRole =
            member.roles.highest.name === "@everyone"
                ? "None"
                : member.roles.highest.toString();

        const roleCount = member.roles.cache.size - 1;

        const embed = new EmbedBuilder()
            .setColor("#5865F2")
            .setTitle("👤 User Information")
            .setThumbnail(user.displayAvatarURL({ dynamic: true, size: 1024 }))
            .addFields(
                {
                    name: "🏷️ Username",
                    value: user.tag,
                    inline: true
                },
                {
                    name: "📝 Display Name",
                    value: member.displayName,
                    inline: true
                },
                {
                    name: "🆔 User ID",
                    value: user.id,
                    inline: false
                },
                {
                    name: "🤖 Bot",
                    value: user.bot ? "Yes" : "No",
                    inline: true
                },
                {
                    name: "🎖️ Highest Role",
                    value: highestRole,
                    inline: true
                },
                {
                    name: "👥 Roles",
                    value: roleCount.toString(),
                    inline: true
                },
                {
                    name: "📅 Account Created",
                    value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`,
                    inline: false
                },
                {
                    name: "📥 Joined Server",
                    value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`,
                    inline: false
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
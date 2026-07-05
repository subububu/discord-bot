module.exports = {
    name: "avatar",
    description: "Shows your or another user's avatar",

    async execute(interaction) {
        const user = interaction.options.getUser("user") || interaction.user;

        const avatarURL = user.displayAvatarURL({ size: 1024 });

        await interaction.reply({
            content: `🖼️ Avatar of ${user.username}`,
            embeds: [
                {
                    image: { url: avatarURL }
                }
            ]
        });
    }
};
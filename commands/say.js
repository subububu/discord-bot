module.exports = {
    name: "say",
    description: "Owner only",

    async execute(interaction) {

        if (interaction.user.id !== process.env.OWNER_ID) {
            return interaction.reply({
                content: "❌ You can't use this command.",
                ephemeral: true
            });
        }

        const message = interaction.options.getString("message");

        await interaction.reply({
            content: "✅ Message sent!",
            ephemeral: true
        });

        await interaction.channel.send(message);
    }
};
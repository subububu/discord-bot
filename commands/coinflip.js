module.exports = {
    name: "coinflip",
    description: "Flip a coin",

    async execute(interaction) {

        const result = Math.random() < 0.5 ? "🪙 Heads" : "🪙 Tails";

        await interaction.reply({
            content: `## ${result}`
        });

    }
};
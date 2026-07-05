module.exports = {
    name: "joke",
    description: "Get a random joke",

    async execute(interaction) {
        try {
            const response = await fetch("https://official-joke-api.appspot.com/random_joke");
            const joke = await response.json();

            await interaction.reply(
                `😂 **${joke.setup}**\n\n${joke.punchline}`
            );
        } catch (err) {
            console.error(err);
            await interaction.reply("❌ Couldn't fetch a joke right now.");
        }
    }
};
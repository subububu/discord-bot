const { REST, Routes } = require("discord.js");
require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
});

require("./events/ready")(client);
require("./events/messageCreate")(client);
require("./events/interactionCreate")(client);
require("./commandHandler")(client);
client.login(process.env.DISCORD_TOKEN);
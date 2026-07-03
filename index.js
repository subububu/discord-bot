require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
});

const replies = [
    "ping dherai vayena rw!👀",
    "What's up? 😎",
    "ek choti vaneko bujhdaina? 😤",
    "Need something?",
    "spam nahan nw radi"
];

let lastReply = -1;

client.once("ready", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
    if (message.author.bot) return;

    if (message.mentions.has(client.user)) {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * replies.length);
        } while (randomIndex === lastReply);

        lastReply = randomIndex;

        message.reply(replies[randomIndex]);
    }
});

client.login(process.env.TOKEN);
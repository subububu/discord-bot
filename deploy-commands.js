require("dotenv").config();
const { REST, Routes } = require("discord.js");

const commands = [
    {
        name: "help",
        description: "Shows all bot commands"
    },
    {
        name: "info",
        description: "Shows bot information"
    },
    {
        name: "ping",
        description: "Check bot latency"
    },
    {
    name: "avatar",
    description: "Show user avatar",
    options: [
        {
            name: "user",
            description: "Select a user",
            type: 6,
            required: false
        }
    ]
},
    {
    name: "userinfo",
    description: "Shows information about a user",
    options: [
        {
            name: "user",
            description: "Select a user",
            type: 6,
            required: false
        }
    ]
},
    {
        name: "serverinfo",
        description: "Server information"
    },
    {
        name: "coinflip",
        description: "Flip a coin"
    },
{
    name: "joke",
    description: "Get a random joke"
},
    {
        name: "roll",
        description: "Roll a number"
    },
{
    name: "say",
    description: "Owner only: Make the bot say something",
    options: [
        {
            name: "message",
            description: "Message to send",
            type: 3,
            required: true
        }
    ]
},
{
    name: "sayembed",
    description: "Owner only: Send an embed",
    options: [
        {
            name: "title",
            description: "Embed title",
            type: 3,
            required: true
        },
        {
            name: "description",
            description: "Embed description",
            type: 3,
            required: true
        }
    ]
},
    {
    name: "randify",
    description: "Randify a user",
    options: [
        {
            name: "user",
            description: "User to randify",
            type: 6,
            required: true
        }
    ]
}
];

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log("Deploying slash commands...");
await rest.put(
    Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID_1
    ),
    { body: commands }
);

await rest.put(
    Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID_2
    ),
    { body: commands }
);

        console.log("Slash commands deployed!");
    } catch (error) {
        console.error(error);
    }
})();
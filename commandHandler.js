const fs = require("fs");

module.exports = (client) => {
    client.commands = new Map();

    const commandFiles = fs.readdirSync("./commands").filter(file => file.endsWith(".js"));

    for (const file of commandFiles) {
        console.log("LOADING FILE:", file);

        const command = require(`./commands/${file}`);

        console.log("COMMAND:", command.name);

        client.commands.set(command.name, command);
    }
};
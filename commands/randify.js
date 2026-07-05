const { AttachmentBuilder } = require("discord.js");
const { createCanvas, loadImage } = require("canvas");
const path = require("path");

module.exports = {
    name: "randify",
    description: "Randify a user",

    async execute(interaction) {

        await interaction.deferReply();

        const user = interaction.options.getUser("user");

        if (!user) {
            return interaction.editReply("Select a user!");
        }

        const avatarURL = user.displayAvatarURL({
            extension: "png",
            size: 512
        });

        const avatar = await loadImage(avatarURL);
        const clown = await loadImage(
            path.join(__dirname, "../assets/clown.png")
        );

        const canvas = createCanvas(512, 512);
        const ctx = canvas.getContext("2d");

        ctx.drawImage(avatar, 0, 0, 512, 512);
        ctx.drawImage(clown, 50, 120, 420, 420);

        const attachment = new AttachmentBuilder(canvas.toBuffer(), {
            name: "randified.png"
        });

        await interaction.editReply({
            content: `🤡 ${user} has been Randified!`,
            files: [attachment]
        });
    }
};
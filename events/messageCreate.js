module.exports = (client) => {
const replies = [
    "What's up? 😎",
    "Need something?",
    "ping dherai vayena rw!👀",
    "ek choti vaneko bujhdaina? 😤",
    "spam nahan nw radi"
];

let replyIndex = 0;
let firstMention = true;
client.on("messageCreate", (message) => {
    if (message.author.bot) return;

    if (message.mentions.has(client.user)) {
if (firstMention) {
    firstMention = false;
    return message.reply(
    "👋 **Hey there! I'm RandiBot.**\n\n" +
    "Thanks for the ping! Here's how to get started:\n\n" +
    "📖 `/help` — View all available commands.\n" +
    "ℹ️ `/info` — Learn more about me.\n\n" +
    "Have fun! 😄"
);
}
        message.reply(replies[replyIndex]);

replyIndex++;

if (replyIndex >= replies.length) {
    replyIndex = 0;
}
    }
});
};
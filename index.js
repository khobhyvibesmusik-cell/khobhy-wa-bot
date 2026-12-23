const config = require("./config");

console.log("================================");
console.log(config.botName);
console.log("Version:", config.version);
console.log("Owner:", config.owner);
console.log("================================");

async function startBot() {
    console.log("Bot is starting...");
    console.log("Configuration loaded successfully.");
    console.log("WhatsApp connection: Not configured yet.");
}

startBot();

// noinspection JSUnusedGlobalSymbols
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { Client, Collection, GatewayIntentBits} = require("discord.js");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.commands = new Collection();
const commandsPath = path.join(__dirname, "commands");
for (const item of fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'))) {
  const cmd = require(path.join(commandsPath, item));
  if (cmd.data && cmd.execute) client.commands.set(cmd.data.name, cmd);
}

const {permsAutocomplete} = require('commands/permission.js');

client.on("interactionCreate", async (interaction) => {
  if (interaction.isAutocomplete()) {
    if (interaction.commandName === "permission") {
      return await permsAutocomplete(interaction);
    }
    // noinspection UnnecessaryReturnStatementJS
    return;
  }

  if (interaction.isChatInputCommand()) {
    const command = client.commands.get(interaction.commandName);
    if (command) await command.execute(interaction); else await interaction.reply("Failed to execute command"); console.error(`Failed to execute command "${interaction.commandName}"`);
  }
})

client.once('clientReady', async () => {
  console.log(`Logged in at ${client.user.tag}`);
})

// noinspection JSIgnoredPromiseFromCall
client.login(process.env.TOKEN);
require("dotenv").config();
const { App } = require("@slack/bolt");

const registerCommand = require("./listeners/command");
const registerView = require("./listeners/view");
const registerMessage = require("./listeners/message");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

registerCommand(app);
registerView(app);
registerMessage(app);

(async () => {
  await app.start();
  console.log("⚡️ Block Kit Previewer running (Socket Mode)");
})();

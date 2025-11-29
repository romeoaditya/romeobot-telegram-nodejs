const Bot = require("./app/Bot");
require("dotenv").config();

const token = process.env.TELEGRAM_TOKEN;
const options = {polling: true};
console.log("starting bot...");
const telebot = new Bot(token, options);

const main = () => {
  console.log("Checking features...");
  telebot.getHelp();
  telebot.getGreeting();
  telebot.getFollow();
  telebot.getSticker();
  telebot.getQuotes();
  telebot.getNews();
  telebot.getQuake();
  console.log("Features ready!");
};
main();
console.log("Bot is ready now!");

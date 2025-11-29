const TelegramBot = require("node-telegram-bot-api");
require("dotenv").config();

const token = process.env.TELEGRAM_TOKEN;

const bot = new TelegramBot(token, {polling: true});

// ini listener untuk semua message (APAPUN PESANNYA)
// bot.on("message", async (data) => {
//   if (data.text !== "!halo") {
//     const botProfile = await bot.getMe();
//     bot.sendMessage(
//       data.from.id,
//       `Halo 👋, perkenalkan saya adalah ${botProfile.username}! \nAda yang bisa saya bantu?`
//     );
//   }
// });

// ini listener untuk message specific sticker only
bot.on("sticker", (data) => {
  bot.sendMessage(data.from.id, data.sticker.emoji);
});

// spesifik hanya ketika user ketik !halo
bot.onText(/^!halo$/, (data) => {
  bot.sendMessage(data.from.id, "Halo juga!");
});

// ketika user ketik !follow testing, maka kata kata testing akan ditangkap
bot.onText(/^!follow(.+)/, (data, after) => {
  bot.sendMessage(data.from.id, `following: ${after[1]}`);
});

// fetching quotes API
bot.onText(/^!quote$/, async (data) => {
  // Ambil data dari internet
  const quoteEndpoint = "https://api.kanye.restasd";

  try {
    const apiCall = await fetch(quoteEndpoint);
    const {quote} = await apiCall.json();
    bot.sendMessage(data.from.id, `Quotes hari ini : ${quote}`);
  } catch (error) {
    bot.sendMessage(
      data.from.id,
      "Error fetching quotes, Please try again later 🙏"
    );
  }
});

// fetching news API
bot.onText(/^!news$/, async (data) => {
  const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia";
  console.log(newsEndpoint);
  bot.sendMessage(data.from.id, "Mohon tunggu sebentar...");

  try {
    const apiCall = await fetch(newsEndpoint);
    const response = await apiCall.json();
    const maxNews = 2;

    for (let i = 0; i < maxNews; i++) {
      const news = response.posts[i];
      const {title, image, headline, link} = news;
      bot.sendPhoto(data.from.id, image, {
        caption: `${title}\n\n${headline}\n\n${link}`,
      });
    }
  } catch (error) {
    console.error(error);
  }
});

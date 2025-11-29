const TelegramBot = require("node-telegram-bot-api");
const command = require("../libs/command");
const {invalidCommandMessage, helpTextMessage} = require("../libs/consant");

class Bot extends TelegramBot {
  constructor(token, options) {
    super(token, options);
    this.on("message", (data) => {
      console.log(
        `Invalid command executed by ${data.from.username} => ${data.text}`
      );
      const isInCommand = Object.values(command).some((keyword) =>
        keyword.test(data.text)
      );
      if (!isInCommand) {
        this.sendMessage(data.from.id, invalidCommandMessage, {
          reply_markup: {
            inline_keyboard: [
              [{text: "Panduan Pengguna", callback_data: "go_to_help"}],
            ],
          },
        });
      }
    });
    this.on("callback_query", (callback) => {
      const callbackName = callback.data;
      if (callbackName === "go_to_help") {
        this.sendMessage(callback.from.id, helpTextMessage);
      }
    });
  }
  getGreeting() {
    this.onText(command.greating, (data) => {
      console.log("getGreating Executed By " + data.from.username);
      this.sendMessage(data.from.id, "Halo juga!");
    });
  }
  getFollow() {
    this.onText(command.follow, (data, after) => {
      console.log("getFollow Executed By " + data.from.username);
      this.sendMessage(data.from.id, ` Following you 👇`);
      this.sendMessage(data.from.id, `${after[1]}`);
    });
  }
  getSticker() {
    this.on("sticker", (data) => {
      console.log("getSticker Executed By " + data.from.username);
      this.sendMessage(data.from.id, data.sticker.emoji);
    });
  }

  getQuotes() {
    this.onText(command.quote, async (data) => {
      console.log("getQuotes Executed By " + data.from.username);
      const quoteEndpoint = "https://api.kanye.rest";

      try {
        const apiCall = await fetch(quoteEndpoint);
        const response = await apiCall.json();
        const {quote} = response;
        this.sendMessage(data.from.id, quote);
      } catch (error) {
        this.sendMessage(data.from.id, "Terjadi kesalahan");
        console.error(error);
      }
    });
  }
  getNews() {
    this.onText(command.news, async (data) => {
      console.log("getNews Executed By " + data.from.username);
      const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia";
      console.log(newsEndpoint);
      this.sendMessage(data.from.id, "Mohon tunggu sebentar...");

      try {
        const apiCall = await fetch(newsEndpoint);
        const response = await apiCall.json();
        const maxNews = 2;

        for (let i = 0; i < maxNews; i++) {
          const news = response.posts[i];
          const {title, image, headline, link} = news;
          this.sendPhoto(data.from.id, image, {
            caption: `${title}\n\n${headline}\n\n${link}`,
          });
        }
      } catch (error) {
        this.sendMessage(data.from.id, "Terjadi kesalahan");
        console.error(error);
      }
    });
  }

  getQuake() {
    this.onText(command.quake, async (data) => {
      console.log("getQuake Executed By " + data.from.username);
      const quakeEndpoint =
        "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json";
      this.sendMessage(data.from.id, "Mohon tunggu sebentar...");
      try {
        const apiCall = await fetch(quakeEndpoint);
        const response = await apiCall.json();
        const {gempa} = response.Infogempa;
        const {Wilayah, Magnitude, Tanggal, Jam, Kedalaman, Shakemap} = gempa;
        const imgSourceUrl = "https://data.bmkg.go.id/DataMKG/TEWS/" + Shakemap;

        this.sendPhoto(data.from.id, imgSourceUrl, {
          caption: `Info gempa terbaru : \n\nWilayah : ${Wilayah}\nMagnitude : ${Magnitude} SR\nTanggal : ${Tanggal}\nJam : ${Jam}\nKedalaman : ${Kedalaman}`,
        });
      } catch (error) {
        this.sendMessage(data.from.id, "Terjadi kesalahan");
        console.error(error);
      }
    });
  }

  getHelp() {
    this.onText(command.help, async (data) => {
      this.sendMessage(data.from.id, helpTextMessage);
    });
  }
}
module.exports = Bot;

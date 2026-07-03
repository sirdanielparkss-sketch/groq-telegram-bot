require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api").default;
const axios = require("axios");

const bot = new TelegramBot(
  process.env.TELEGRAM_BOT_TOKEN,
  { polling: true }
);

console.log("Groq AI Bot Running...");

bot.on("message", async (msg) => {

  const chatId = msg.chat.id;
  const userMessage = msg.text;

  if (!userMessage) return;

  try {

    bot.sendChatAction(chatId, "typing");

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",

        messages: [
          {
            role: "system",
            content: "You are a helpful AI assistant."
          },
          {
            role: "user",
            content: userMessage
          }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const aiReply =
      response.data.choices[0].message.content;

    bot.sendMessage(chatId, aiReply);

  } catch (error) {

    console.log(error.response?.data || error.message);

    bot.sendMessage(chatId, "Error aa gaya");
  }

});

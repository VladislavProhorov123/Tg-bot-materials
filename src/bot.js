import express from "express";
import { Bot } from "grammy";
import dotenv from "dotenv";

import { registerStartHandler } from "./handlers/start.handler.js";
import { registerCallbackHandler } from "./handlers/callback.handler.js";

dotenv.config();

// ==========================
// Express
// ==========================
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("🤖 InterviewKit Bot is running!");
});

app.listen(PORT, () => {
  console.log(`🌐 Server started on port ${PORT}`);
});

// ==========================
// Telegram Bot
// ==========================
const bot = new Bot(process.env.BOT_TOKEN);

registerStartHandler(bot);
registerCallbackHandler(bot);

await bot.api.setMyCommands([
  {
    command: "start",
    description: "Запустить бота",
  },
  {
    command: "help",
    description: "Помощь",
  },
  {
    command: "game",
    description: "Бросить кубик 🎲",
  },
]);

bot.catch((err) => {
  console.error("Ошибка:");
  console.error(err.error);
});

bot.start();

console.log("🤖 Bot started");
import { InlineKeyboard } from "grammy";

import { checkSubscription } from "../utils/checkSubscription.js";
import { mainKeyboard } from "../keyboards/main.keyboard.js";

export function registerStartHandler(bot) {
  bot.command("start", async (ctx) => {
    // Приветствие
    await ctx.reply(`👋 Добро пожаловать в InterviewKit!

Здесь собраны материалы для подготовки к техническим собеседованиям.

📚 Что внутри:

🎯 Вопросы к собеседованиям
💻 Практические задачи
📑 Шпаргалки
📚 Полезные материалы

Материалы регулярно пополняются новыми файлами.`);

    const subscribed = await checkSubscription(ctx);

    // Если не подписан
    if (!subscribed) {
      const keyboard = new InlineKeyboard()
        .url("📢 Подписаться", "https://t.me/vladprohorov_web")
        .row()
        .text("✅ Проверить подписку", "check_sub");

      return ctx.reply(
        `🔒 Для доступа к материалам необходимо подписаться на наш Telegram-канал.

После подписки нажмите кнопку «Проверить подписку».`,
        {
          reply_markup: keyboard,
        },
      );
    }

    // Если уже подписан
    await ctx.reply("✅ Подписка подтверждена!\n\n👇 Выберите раздел:", {
      reply_markup: mainKeyboard,
    });
  });
  bot.command("help", async (ctx) => {
    await ctx.reply(
      `📚 <b>InterviewKit</b>

Бот поможет подготовиться к техническим собеседованиям.

Доступные разделы:

🎯 Вопросы к собеседованиям
💻 Практические задачи
📑 Шпаргалки
📚 Полезные материалы

Используйте /start, чтобы открыть главное меню.`,
      {
        parse_mode: "HTML",
      },
    );
  });

  bot.command("game", async (ctx) => {
    await ctx.reply("🎲 Бросаем кубик...");
    await ctx.replyWithDice({
      emoji: "🎲",
    });
  });
}

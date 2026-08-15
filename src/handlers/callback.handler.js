import { InlineKeyboard, InputFile } from "grammy";
import path from "node:path";

import { mainKeyboard } from "../keyboards/main.keyboard.js";
import { questionsKeyboard } from "../keyboards/questions.keyboard.js";
import { afterFileKeyboard } from "../keyboards/afterFile.keyboard.js";
import { checkSubscription } from "../utils/checkSubscription.js";
import { materialsKeyboard } from "../keyboards/materials.keyboard.js";
import { afterMaterialsKeyboard } from "../keyboards/afterMaterials.keyboard.js";
import { tasksKeyboard } from "../keyboards/tasks.keyboard.js";
import { guidesKeyboard } from "../keyboards/guides.keyboard.js";

export function registerCallbackHandler(bot) {
  // ==========================
  // Проверка подписки
  // ==========================
  bot.callbackQuery("check_sub", async (ctx) => {
    await ctx.answerCallbackQuery();

    const subscribed = await checkSubscription(ctx);

    if (!subscribed) {
      const keyboard = new InlineKeyboard()
        .url("📢 Подписаться", "https://t.me/vladprohorov_web")
        .row()
        .text("✅ Проверить подписку", "check_sub");

      return await ctx.reply(
        `❌ Вы еще не подписаны на канал.

Подпишитесь и снова нажмите «Проверить подписку».`,
        {
          reply_markup: keyboard,
        },
      );
    }

    await ctx.reply("✅ Подписка подтверждена!\n\n👇 Выберите раздел:", {
      reply_markup: mainKeyboard,
    });
  });

  bot.callbackQuery("guides", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.editMessageText(
      `📘 Гайды

Практические материалы с объяснениями важных тем для Frontend-разработчика.

Выберите гайд 👇`,
      {
        reply_markup: guidesKeyboard,
      },
    );
  });

  bot.callbackQuery("guide_mutation", async (ctx) => {
    await ctx.answerCallbackQuery();

    const filePath = path.resolve(
      "materials/questions/methods_js.pdf",
    );

    await ctx.reply(
      `<b>📘 Мутирующие и немутирующие методы массивов в JavaScript</b>

В этом гайде разберём:

• Что такое мутирующие методы
• Что такое немутирующие методы
• Популярные методы массивов
• Как работают эти методы
• Практические примеры
• Best Practices

В конце вас ждут вопросы для самопроверки.

<b>💡 Рекомендация:</b>

Не просто читайте примеры — попробуйте самостоятельно объяснить, почему конкретный метод мутирует или не мутирует исходный массив.`,
      {
        parse_mode: "HTML",
      },
    );

    await ctx.replyWithDocument(new InputFile(filePath), {
      caption: "📘 Мутирующие и немутирующие методы",
    });

    await ctx.reply(
      `✅ Гайд отправлен.

Удачи в изучении! 🚀`,
      {
        reply_markup: afterFileKeyboard,
      },
    );
  });

  // ==========================
  // Главное меню -> Вопросы
  // ==========================
  bot.callbackQuery("questions", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.editMessageText(
      `🎯 Вопросы к собеседованию

Выберите материал для изучения 👇`,
      {
        reply_markup: questionsKeyboard,
      },
    );
  });

  bot.callbackQuery("tasks", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.editMessageText(
      `💻 Практические задачи

Выберите материал для изучения 👇`,
      {
        reply_markup: tasksKeyboard,
      },
    );
  });

  bot.callbackQuery("file_tasks_js", async (ctx) => {
    await ctx.answerCallbackQuery();

    const filePath = path.resolve("materials/questions/js20.pdf");

    await ctx.reply(
      `<b>💻 20 задач по JavaScript для Junior Developer</b>

Внутри файла собраны популярные задачи такие как:

• FizzBazz
• Palindrome
• Reverse String
• Max/Min Number
• Find Average
• И многое другое

<b>💡 Рекомендация:</b>

Решайте каждую задачу самостоятельно. Если не получилось — разберите решение и попробуйте написать его заново без подсказок.`,
      {
        parse_mode: "HTML",
      },
    );

    await ctx.replyWithDocument(new InputFile(filePath), {
      caption: "💻 20 задач по JavaScript",
    });

    await ctx.reply(
      `✅ Материал отправлен.

Удачи в решении задач! 🚀`,
      {
        reply_markup: afterFileKeyboard,
      },
    );
  });

  // ==========================
  // Назад в главное меню
  // ==========================
  bot.callbackQuery("back", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.editMessageText("👇 Выберите раздел:", {
      reply_markup: mainKeyboard,
    });
  });

  // ==========================
  // JavaScript
  // ==========================
  bot.callbackQuery("file_junior", async (ctx) => {
    await ctx.answerCallbackQuery();

    const filePath = path.resolve("materials/questions/75+_questions.pdf");

    await ctx.reply(
      `<b>📄 75+ вопросов для Junior Frontend Developer</b>

Внутри файла собраны самые популярные вопросы по:

• JavaScript
• Браузер и сети
• Архитектура и подходы
• React
• TypeScript
• Computer Science
• Фреймворки и рендеринг
• Процессы разработки

<b>💡 Рекомендация:</b>

Не спешите сразу искать ответы. Попробуйте самостоятельно ответить на каждый вопрос, а затем проверьте свои знания по документации или на практике.`,
      {
        parse_mode: "HTML",
      },
    );

    await ctx.replyWithDocument(new InputFile(filePath), {
      caption: "📄 75+ вопросов для Junior Frontend Developer",
    });

    await ctx.reply(
      `✅ Материал отправлен.

Удачи в подготовке! 🚀`,
      {
        reply_markup: afterFileKeyboard,
      },
    );
  });

  bot.callbackQuery("file_react", async (ctx) => {
    await ctx.answerCallbackQuery();

    const filePath = path.resolve("materials/questions/react40+.pdf");

    await ctx.reply(
      `<b>⚛️ 40+ вопросов по React</b>

Внутри файла собраны популярные вопросы по:

• Основам
• Virtual DOM
• Компоненты
• Props и State
• Hooks
• Рендеринг
• React Router
• Производительность
• Безопасность

<b>💡 Рекомендация:</b>

Попробуйте сначала самостоятельно ответить на каждый вопрос, а затем сравните свои знания с документацией и практикой.`,
      {
        parse_mode: "HTML",
      },
    );

    await ctx.replyWithDocument(new InputFile(filePath), {
      caption: "⚛️ 40+ вопросов по React",
    });

    await ctx.reply(
      `✅ Материал отправлен.

Удачи в подготовке! 🚀`,
      {
        reply_markup: afterFileKeyboard,
      },
    );
  });

  // ==========================
  // Пока нет материалов
  // ==========================
  bot.callbackQuery("tasks", async (ctx) => {
    await ctx.answerCallbackQuery({
      text: "Раздел скоро появится 🚀",
      show_alert: true,
    });
  });

  bot.callbackQuery("cheatsheets", async (ctx) => {
    await ctx.answerCallbackQuery({
      text: "Раздел скоро появится 🚀",
      show_alert: true,
    });
  });

  bot.callbackQuery("useful", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.editMessageText(
      `📚 Полезные материалы

Выберите интересующий материал 👇`,
      {
        reply_markup: materialsKeyboard,
      },
    );
  });

  bot.callbackQuery("roadmap", async (ctx) => {
    await ctx.answerCallbackQuery();

    await ctx.reply(
      `<b>🗺️ Roadmap.sh</b>

Один из лучших бесплатных ресурсов для изучения веб-разработки.

<b>Что есть внутри:</b>

• Frontend
• Backend
• Full Stack
• React
• Node.js
• TypeScript
• PostgreSQL
• Docker
• Git
• DevOps
• System Design

Изучайте темы последовательно и отмечайте уже изученное.

🔗 https://roadmap.sh`,
      {
        parse_mode: "HTML",
      },
    );

    await ctx.reply("👇 Что хотите сделать дальше?", {
      reply_markup: afterMaterialsKeyboard,
    });
  });
}

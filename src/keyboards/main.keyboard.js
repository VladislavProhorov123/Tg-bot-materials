import { InlineKeyboard } from "grammy";

export const mainKeyboard = new InlineKeyboard()
  .text("🎯 Вопросы", "questions")
  .row()
  .text("💻 Задачи", "tasks")
  .row()
  .text("📘 Гайды", "guides")
  .row()
  .text("📚 Полезные материалы", "useful");

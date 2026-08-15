import { InlineKeyboard } from "grammy";

export const afterFileKeyboard = new InlineKeyboard()
  .text("🎯 Еще вопросы", "questions")
  .row()
  .text("💻 Задачи", "tasks")
  .row()
  .text("📘 Гайды", "guides")
  .row()
  .text("📚 Главное меню", "back");
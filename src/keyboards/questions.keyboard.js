import { InlineKeyboard } from "grammy";

export const questionsKeyboard = new InlineKeyboard()
  .text("📄 75+ вопросов для подготовки к собеседованию", "file_junior")
  .row()
  .text("⚛️ 40+ вопросов по React", "file_react")
  .row()
  .text("⬅️ Главное меню", "back");

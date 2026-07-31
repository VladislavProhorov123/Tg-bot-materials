import { InlineKeyboard } from "grammy";

export const afterFileKeyboard = new InlineKeyboard()
  .text("🎯 Еще вопросы", "questions")
  .row()
  .text("📚 Главное меню", "back");
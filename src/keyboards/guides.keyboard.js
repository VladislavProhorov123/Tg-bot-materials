import { InlineKeyboard } from "grammy";

export const guidesKeyboard = new InlineKeyboard()
  .text("📘 Мутирующие и немутирующие методы", "guide_mutation")
  .row()
  .text("⬅️ Главное меню", "back");

import { InlineKeyboard } from "grammy";

export const materialsKeyboard = new InlineKeyboard()
  .text("🗺️ Roadmap", "roadmap")
  .row()
  .text("⬅️ Назад", "back");
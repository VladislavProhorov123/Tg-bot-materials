import { InlineKeyboard } from "grammy";

export const afterMaterialsKeyboard = new InlineKeyboard()
  .text("📚 Полезные материалы", "useful")
  .row()
  .text("🏠 Главное меню", "back");
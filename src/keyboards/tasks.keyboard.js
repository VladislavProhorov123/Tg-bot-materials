import { InlineKeyboard } from "grammy";

export const tasksKeyboard = new InlineKeyboard()
  .text("💻 20 задач по JavaScript", "file_tasks_js")
  .row()
  .text("⬅️ Главное меню", "back");
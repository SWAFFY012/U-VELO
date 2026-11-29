/** Идентификаторы JS-целей в Метрике (счётчик «Ю-Вело»). */
export type MetrikaGoal =
  | "phone_click"
  | "telegram_click"
  | "whatsapp_click"
  | "avito_click"
  | "lead_submit";

/** Определяет цель по адресу ссылки. Ничего не возвращает для обычных ссылок. */
export function goalForHref(href: string): MetrikaGoal | null {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "phone_click";
  if (/^https?:\/\/(www\.)?(t\.me|telegram\.me)\//.test(value)) return "telegram_click";
  if (/^https?:\/\/(www\.)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(value)) return "whatsapp_click";
  if (/^https?:\/\/(www\.|m\.)?avito\.ru\//.test(value)) return "avito_click";
  return null;
}

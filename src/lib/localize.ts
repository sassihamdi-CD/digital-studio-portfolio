import { translations } from "./translations";
import type { Lang } from "./i18n";

export function translateText(source: string, lang: Lang): string {
  if (lang === "en") return source;
  const normalized = source.trim().replace(/\s+/g, " ");
  const entry = translations[normalized];
  if (entry) return entry[lang === "it" ? 0 : 1];
  // Compose translated labels without altering names, IDs or numerical facts.
  const parts = source.split(/( · | — | \/ |: | \n)/);
  if (parts.length > 1) return parts.map(part => {
    const translated = translations[part.trim()];
    return translated?.[lang === "it" ? 0 : 1] ?? part;
  }).join("");
  return source;
}
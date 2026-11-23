import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { translateText } from "@/lib/localize";

export function LocalizedMetadata() {
  const { lang } = useT();
  const meta = useRouterState({ select: state => state.matches.at(-1)?.meta });
  useEffect(() => {
    for (const item of meta ?? []) {
      if (!item) continue;
      if ("title" in item && typeof item.title === "string") {
        document.title = translateText(item.title, lang);
      } else if ("content" in item && typeof item.content === "string") {
        const key = "name" in item ? "name" : "property";
        const value = "name" in item ? item.name : "property" in item ? item.property : null;
        if (value !== "description" && value !== "og:title" && value !== "og:description") continue;
        document.querySelector(`meta[${key}="${value}"]`)?.setAttribute("content", translateText(item.content, lang));
      }
    }
  }, [lang, meta]);
  return null;
}
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "af", "zu"],
  defaultLocale: "en",
  localePrefix: "always",
});

export const localeLabels: Record<(typeof routing.locales)[number], string> = {
  en: "English",
  af: "Afrikaans",
  zu: "isiZulu",
};

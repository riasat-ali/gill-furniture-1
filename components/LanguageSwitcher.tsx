"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const SHORT_LABELS: Record<(typeof routing.locales)[number], string> = {
  en: "EN",
  af: "AF",
  zu: "ZU",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 border border-line px-1 py-1">
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          className={`px-2 py-1 font-sans text-[12px] font-medium transition-colors ${
            l === locale
              ? "bg-ink text-paper"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {SHORT_LABELS[l]}
        </Link>
      ))}
    </div>
  );
}

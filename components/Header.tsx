import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navLinks, site, whatsappLink } from "@/lib/site-config";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-medium tracking-tight text-ink">
            Gill
          </span>
          <span className="hidden font-sans text-[11px] uppercase tracking-[0.28em] text-ink-soft sm:inline">
            Furniture
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-[13px] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <a
            href={`tel:+${site.phones[0].href}`}
            className="hidden font-sans text-[13px] text-ink-soft hover:text-ink lg:inline"
          >
            {site.phones[0].number}
          </a>
          <a
            href={whatsappLink(site.phones[0].href)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 font-sans text-[13px] font-medium text-paper transition-colors hover:bg-brass"
          >
            {tc("whatsappUs")}
          </a>
        </div>
      </div>

      {/* mobile nav */}
      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-2.5 lg:hidden">
        <div className="flex gap-5 overflow-x-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 font-sans text-[12px] uppercase tracking-[0.12em] text-ink-soft"
            >
              {t(link.key)}
            </Link>
          ))}
        </div>
        <div className="shrink-0 sm:hidden">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}

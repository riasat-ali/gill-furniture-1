import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { categories, footerLinks, site, whatsappLink } from "@/lib/site-config";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tCat = useTranslations("categories");

  return (
    <footer className="border-t border-line bg-stone">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-display text-lg font-medium text-ink">
              Gill Furniture
            </span>
            <p className="mt-3 max-w-xs font-sans text-[14px] leading-relaxed text-ink-soft">
              {t("tagline")}
            </p>
            <a
              href={site.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-sans text-[13px] text-brass underline underline-offset-4"
            >
              {site.tiktok.handle} {t("tiktokLink")}
            </a>
          </div>

          <div>
            <h3 className="font-sans text-[12px] uppercase tracking-[0.16em] text-ink-soft">
              {t("catalogueHeading")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/catalogue/${c.slug}`}
                    className="font-sans text-[14px] text-ink hover:text-brass"
                  >
                    {tCat(`${c.key}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[12px] uppercase tracking-[0.16em] text-ink-soft">
              {t("siteHeading")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-sans text-[14px] text-ink hover:text-brass"
                  >
                    {tNav(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[12px] uppercase tracking-[0.16em] text-ink-soft">
              {t("contactHeading")}
            </h3>
            <ul className="mt-4 space-y-2.5 font-sans text-[14px] text-ink">
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a
                    href={whatsappLink(p.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brass"
                  >
                    {p.label}: {p.number}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-brass">
                  {site.email}
                </a>
              </li>
              <li className="text-ink-soft">{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-stone-dark pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[12px] text-ink-soft">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
          <p className="font-sans text-[12px] text-ink-soft">
            {t("codNote")}
          </p>
        </div>
      </div>
    </footer>
  );
}

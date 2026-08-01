import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Eyebrow from "@/components/Eyebrow";
import { site, whatsappLink } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return { title: `${t("heading")} | Gill Furniture`, description: t("body") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");
  const tc = await getTranslations("common");

  const phoneLabels = [t("sales"), t("enquiries")];

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h1 className="mt-1 font-display text-[36px] font-medium text-ink sm:text-[46px]">
        {t("heading")}
      </h1>
      <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-ink-soft">
        {t("body")}
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {site.phones.map((p, i) => (
          <div key={p.href} className="border border-line p-6">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-soft">
              {phoneLabels[i] ?? p.label}
            </p>
            <p className="mt-2 font-display text-[22px] font-medium text-ink">
              {p.number}
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={whatsappLink(p.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[13px] text-brass underline underline-offset-4"
              >
                WhatsApp
              </a>
              <a
                href={`tel:+${p.href}`}
                className="font-sans text-[13px] text-brass underline underline-offset-4"
              >
                {tc("call")}
              </a>
            </div>
          </div>
        ))}

        <div className="border border-line p-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            {t("email")}
          </p>
          <p className="mt-2 font-display text-[20px] font-medium text-ink break-all">
            {site.email}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block font-sans text-[13px] text-brass underline underline-offset-4"
          >
            {t("sendEmail")}
          </a>
        </div>
      </div>

      <div className="mt-10 border border-line bg-stone p-6">
        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          {t("location")}
        </p>
        <p className="mt-2 font-sans text-[15px] text-ink">{site.location}</p>
        <p className="mt-3 font-sans text-[13px] text-ink-soft">
          {t("locationNote")}
        </p>
      </div>
    </section>
  );
}

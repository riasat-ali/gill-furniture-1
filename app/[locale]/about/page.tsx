import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { site, whatsappLink } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return { title: `${t("heading")} | Gill Furniture`, description: t("body1") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aboutPage");

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 className="mt-1 font-display text-[36px] font-medium leading-tight text-ink sm:text-[42px]">
            {t("heading")}
          </h1>
          <p className="mt-5 max-w-md font-sans text-[15px] leading-relaxed text-ink-soft">
            {t("body1")}
          </p>
          <p className="mt-4 max-w-md font-sans text-[15px] leading-relaxed text-ink-soft">
            {t("body2")}
          </p>
          <a
            href={whatsappLink(site.phones[0].href)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center bg-ink px-6 py-3.5 font-sans text-[14px] font-medium text-paper transition-colors hover:bg-brass"
          >
            {t("cta")}
          </a>
        </div>
        <Photo
          src="/images/taupe-kitchen-pantry-set-1.jpg"
          alt="Kitchen cabinetry built by Gill Furniture"
          ratio="4/3"
          seed={2}
        />
      </div>
    </section>
  );
}

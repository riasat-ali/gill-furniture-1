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
  const t = await getTranslations({ locale, namespace: "customFurniturePage" });
  return {
    title: `${t("heroHeading")} | Gill Furniture`,
    description: t("heroBody"),
  };
}

export default async function CustomFurniturePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("customFurniturePage");

  const message = "Hi Gill Furniture, I'd like to enquire about a custom piece.";
  const steps = [1, 2, 3, 4].map((n) => ({
    title: t(`step${n}Title`),
    body: t(`step${n}Body`),
  }));

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>{t("heroEyebrow")}</Eyebrow>
            <h1 className="font-display text-[36px] font-medium leading-tight text-ink sm:text-[46px]">
              {t("heroHeading")}
            </h1>
            <p className="mt-5 max-w-md font-sans text-[15px] leading-relaxed text-ink-soft">
              {t("heroBody")}
            </p>
            <a
              href={whatsappLink(site.phones[0].href, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center bg-ink px-6 py-3.5 font-sans text-[14px] font-medium text-paper transition-colors hover:bg-brass"
            >
              {t("heroCta")}
            </a>
          </div>
          <Photo
            src="/images/custom-shelving-1.jpg"
            alt="Example of a custom-built kitchen by Gill Furniture"
            ratio="4/3"
            seed={1}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Eyebrow>{t("stepsEyebrow")}</Eyebrow>
        <h2 className="mt-1 font-display text-[30px] font-medium text-ink sm:text-[36px]">
          {t("stepsHeading")}
        </h2>

        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {steps.map((s, i) => (
            <div key={s.title} className="border-t border-line pt-5">
              <p className="font-sans text-[13px] text-brass">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-[20px] font-medium text-ink">
                {s.title}
              </h3>
              <p className="mt-2 max-w-sm font-sans text-[14px] leading-relaxed text-ink-soft">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-stone">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-20">
          <h2 className="font-display text-[28px] font-medium text-ink sm:text-[32px]">
            {t("ctaHeading")}
          </h2>
          <a
            href={whatsappLink(site.phones[1].href, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center bg-ink px-7 py-3.5 font-sans text-[14px] font-medium text-paper transition-colors hover:bg-brass"
          >
            WhatsApp {site.phones[1].number}
          </a>
        </div>
      </section>
    </>
  );
}

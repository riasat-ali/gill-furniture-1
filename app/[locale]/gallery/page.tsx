import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { site } from "@/lib/site-config";

const GALLERY_IMAGES = [
  { src: "/images/grey-gloss-kitchen-range-1.jpg", alt: "Grey gloss kitchen range" },
  { src: "/images/red-gloss-kitchen-unit-1.jpg", alt: "Red gloss kitchen unit" },
  { src: "/images/light-oak-kitchen-units-1.jpg", alt: "Light oak kitchen units" },
  { src: "/images/matte-black-kitchen-range-1.jpg", alt: "Matte black kitchen range" },
  { src: "/images/taupe-kitchen-pantry-set-1.jpg", alt: "Taupe kitchen pantry set" },
  { src: "/images/white-kitchen-pantry-unit-1.jpg", alt: "White kitchen pantry unit" },
  { src: "/images/cream-kitchen-unit-1.jpg", alt: "Cream kitchen unit" },
  { src: "/images/mocha-wrapped-kitchen-set-1.jpg", alt: "Mocha kitchen set ready for delivery" },
  { src: "/images/mirrored-taupe-kitchen-suite-1.jpg", alt: "Mirrored taupe kitchen suite" },
  { src: "/images/matte-black-kitchen-open-shelving-1.jpg", alt: "Matte black kitchen with open shelving" },
  { src: "/images/light-oak-wide-kitchen-run-1.jpg", alt: "Light oak wide kitchen run" },
  { src: "/images/five-door-wardrobe-2.jpg", alt: "Five-door wardrobe with drawers" },
  { src: "/images/marble-slat-tv-unit-1.jpg", alt: "Marble and wood slat TV unit" },
  { src: "/images/wood-slat-floating-tv-unit-1.jpg", alt: "Wood slat floating TV unit" },
  { src: "/images/marble-tv-wall-led-1.jpg", alt: "Marble TV wall with LED accent" },
  { src: "/images/grey-slat-marble-tv-unit-1.jpg", alt: "Grey slat and marble TV unit" },
  { src: "/images/bedroom-wood-slat-tv-unit-1.jpg", alt: "Bedroom wood slat TV unit" },
  { src: "/images/dark-marble-slat-tv-balcony-1.jpg", alt: "Dark marble and wood slat TV wall" },
  { src: "/images/wood-panel-slat-tv-console-1.jpg", alt: "Wood panel and slat TV console" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "galleryPage" });
  return { title: `${t("heading")} | Gill Furniture`, description: t("body") };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("galleryPage");

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h1 className="mt-1 font-display text-[36px] font-medium text-ink sm:text-[46px]">
        {t("heading")}
      </h1>
      <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-ink-soft">
        {t("body")}
      </p>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {GALLERY_IMAGES.map((img, i) => (
          <Photo key={img.src} src={img.src} alt={img.alt} ratio="1/1" seed={i} />
        ))}
      </div>

      <p className="mt-6 font-sans text-[14px] text-ink-soft">
        {t("moreOnTiktok")} —{" "}
        <a
          href={site.tiktok.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brass underline underline-offset-4"
        >
          {site.tiktok.handle}
        </a>
      </p>
    </section>
  );
}

import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import CategoryTile from "@/components/CategoryTile";
import ProductCard from "@/components/ProductCard";
import { categories, site, whatsappLink } from "@/lib/site-config";
import { getProduct, localizeProduct } from "@/lib/products";

const FEATURED_SLUGS = [
  "grey-gloss-kitchen-range",
  "marble-tv-wall-led",
  "five-door-wardrobe",
  "matte-black-kitchen-range",
  "wood-slat-floating-tv-unit",
  "taupe-kitchen-pantry-set",
];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tc = await getTranslations("common");
  const tCat = await getTranslations("categories");
  const tProd = await getTranslations("products");

  const featured = FEATURED_SLUGS.map(getProduct)
    .filter((p): p is NonNullable<typeof p> => p !== undefined)
    .map((p) => localizeProduct(p, tProd, tCat));

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Eyebrow>{t("heroEyebrow")}</Eyebrow>
            <h1 className="max-w-lg font-display text-[42px] font-medium leading-[1.08] tracking-tight text-ink sm:text-[54px]">
              {t("heroHeading")}
            </h1>
            <p className="mt-5 max-w-md font-sans text-[16px] leading-relaxed text-ink-soft">
              {t("heroBody")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink(site.phones[0].href)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-ink px-6 py-3.5 font-sans text-[14px] font-medium text-paper transition-colors hover:bg-brass"
              >
                {t("heroCtaQuote")}
              </a>
              <Link
                href="/catalogue"
                className="inline-flex items-center border border-ink px-6 py-3.5 font-sans text-[14px] font-medium text-ink transition-colors hover:border-brass hover:text-brass"
              >
                {t("heroCtaBrowse")}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Photo
              src="/images/grey-gloss-kitchen-range-1.jpg"
              alt="Grey gloss kitchen range built by Gill Furniture"
              ratio="3/4"
              seed={0}
              className="col-span-2 sm:col-span-1"
              priority
            />
            <div className="col-span-2 grid grid-cols-2 gap-3 sm:col-span-1 sm:grid-cols-1">
              <Photo
                src="/images/five-door-wardrobe-2.jpg"
                alt="Five-door wardrobe built by Gill Furniture"
                ratio="1/1"
                seed={1}
              />
              <Photo
                src="/images/marble-tv-wall-led-1.jpg"
                alt="Marble TV wall unit built by Gill Furniture"
                ratio="1/1"
                seed={2}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-line bg-stone">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-6 sm:px-8 lg:grid-cols-4">
          {[t("trust1"), t("trust2"), t("trust3"), t("trust4")].map((txt) => (
            <p
              key={txt}
              className="font-sans text-[13px] font-medium text-ink-soft"
            >
              {txt}
            </p>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>{t("categoriesEyebrow")}</Eyebrow>
            <h2 className="mt-1 font-display text-[30px] font-medium text-ink sm:text-[36px]">
              {t("categoriesHeading")}
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="hidden shrink-0 font-sans text-[13px] uppercase tracking-[0.14em] text-brass sm:inline"
          >
            {tc("viewAll")} →
          </Link>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <CategoryTile
              key={c.slug}
              name={tCat(`${c.key}.name`)}
              slug={c.slug}
              description={tCat(`${c.key}.description`)}
              image={c.image}
              index={i}
            />
          ))}
        </div>
      </section>

      {/* Custom furniture banner */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>{t("customEyebrow")}</Eyebrow>
            <h2 className="mt-1 max-w-md font-display text-[30px] font-medium text-paper sm:text-[36px]">
              {t("customHeading")}
            </h2>
            <p className="mt-4 max-w-md font-sans text-[15px] leading-relaxed text-stone">
              {t("customBody")}
            </p>
            <Link
              href="/custom-furniture"
              className="mt-7 inline-flex items-center border border-stone px-6 py-3.5 font-sans text-[14px] font-medium text-paper transition-colors hover:border-brass-light hover:text-brass-light"
            >
              {t("customCta")}
            </Link>
          </div>
          <Photo
            src="/images/custom-shelving-1.jpg"
            alt="Example of a custom-built kitchen by Gill Furniture"
            ratio="16/10"
            seed={2}
          />
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Eyebrow>{t("featuredEyebrow")}</Eyebrow>
        <h2 className="mt-1 font-display text-[30px] font-medium text-ink sm:text-[36px]">
          {t("featuredHeading")}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Gallery + TikTok */}
      <section className="border-t border-line bg-stone">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Eyebrow>{t("galleryEyebrow")}</Eyebrow>
              <h2 className="mt-1 font-display text-[30px] font-medium text-ink sm:text-[36px]">
                {t("galleryHeading")}
              </h2>
            </div>
            <Link
              href="/gallery"
              className="hidden shrink-0 font-sans text-[13px] uppercase tracking-[0.14em] text-brass sm:inline"
            >
              {tc("fullGallery")} →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { src: "/images/light-oak-kitchen-units-1.jpg", alt: "Light oak kitchen units" },
              { src: "/images/grey-slat-marble-tv-unit-1.jpg", alt: "Grey slat and marble TV unit" },
              { src: "/images/taupe-kitchen-pantry-set-1.jpg", alt: "Taupe kitchen pantry set" },
              { src: "/images/bedroom-wood-slat-tv-unit-1.jpg", alt: "Bedroom wood slat TV unit" },
            ].map((img, i) => (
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
        </div>
      </section>
    </>
  );
}

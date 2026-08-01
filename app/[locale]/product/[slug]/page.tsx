import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import ProductCard from "@/components/ProductCard";
import { site, whatsappLink } from "@/lib/site-config";
import {
  getProduct,
  getProductsByCategory,
  localizeProduct,
  products,
} from "@/lib/products";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    products.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Gill Furniture" };
  const tProd = await getTranslations({ locale, namespace: "products" });
  const tCat = await getTranslations({ locale, namespace: "categories" });
  const localized = localizeProduct(product, tProd, tCat);
  return {
    title: `${localized.name} | Gill Furniture`,
    description: localized.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations("productPage");
  const tc = await getTranslations("common");
  const tProd = await getTranslations("products");
  const tCat = await getTranslations("categories");

  const localized = localizeProduct(product, tProd, tCat);

  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3)
    .map((p) => localizeProduct(p, tProd, tCat));

  const message = `Hi Gill Furniture, I'd like to ask about the ${localized.name}.`;

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href={`/catalogue/${product.categorySlug}`}
        className="font-sans text-[13px] text-ink-soft hover:text-brass"
      >
        ← {localized.categoryName}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="grid gap-3">
          <Photo
            src={localized.images[0]}
            alt={localized.name}
            ratio="4/3"
            seed={0}
            priority
          />
          {localized.images.length > 1 && (
            <div
              className="grid gap-3"
              style={{
                gridTemplateColumns: `repeat(${localized.images.length - 1}, minmax(0,1fr))`,
              }}
            >
              {localized.images.slice(1).map((img, i) => (
                <Photo
                  key={img}
                  src={img}
                  alt={localized.name}
                  ratio="4/3"
                  seed={i + 1}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <Eyebrow>{localized.categoryName}</Eyebrow>
          <h1 className="mt-1 font-display text-[34px] font-medium leading-tight text-ink sm:text-[40px]">
            {localized.name}
          </h1>
          <p className="mt-4 font-sans text-[20px] font-medium text-brass">
            {localized.price}
          </p>

          <p className="mt-5 max-w-md font-sans text-[15px] leading-relaxed text-ink-soft">
            {localized.description}
          </p>

          <div className="mt-6 border-t border-line pt-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-soft">
              {t("dimensions")}
            </p>
            <p className="mt-1.5 font-sans text-[15px] text-ink">
              {localized.dimensions}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(site.phones[0].href, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-ink px-6 py-3.5 font-sans text-[14px] font-medium text-paper transition-colors hover:bg-brass"
            >
              {tc("enquireWhatsapp")}
            </a>
            <a
              href={`tel:+${site.phones[0].href}`}
              className="inline-flex items-center border border-ink px-6 py-3.5 font-sans text-[14px] font-medium text-ink transition-colors hover:border-brass hover:text-brass"
            >
              {tc("call")} {site.phones[0].number}
            </a>
          </div>

          <p className="mt-5 font-sans text-[13px] text-ink-soft">
            {t("codNote")}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20 border-t border-line pt-12">
          <Eyebrow>{tc("moreIn", { category: localized.categoryName })}</Eyebrow>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

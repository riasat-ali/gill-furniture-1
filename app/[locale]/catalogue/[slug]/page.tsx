import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Eyebrow from "@/components/Eyebrow";
import ProductCard from "@/components/ProductCard";
import { categories, site, whatsappLink } from "@/lib/site-config";
import { getProductsByCategory, localizeProduct } from "@/lib/products";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    categories.map((c) => ({ locale, slug: c.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  const tCat = await getTranslations({ locale, namespace: "categories" });
  return {
    title: category
      ? `${tCat(`${category.key}.name`)} | Gill Furniture`
      : "Gill Furniture",
    description: category ? tCat(`${category.key}.description`) : undefined,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const t = await getTranslations("categoryPage");
  const tCat = await getTranslations("categories");
  const tc = await getTranslations("common");
  const tProd = await getTranslations("products");
  const items = getProductsByCategory(category.slug).map((p) =>
    localizeProduct(p, tProd, tCat),
  );

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/catalogue"
        className="font-sans text-[13px] text-ink-soft hover:text-brass"
      >
        ← {tc("allCategories")}
      </Link>

      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h1 className="mt-1 font-display text-[36px] font-medium text-ink sm:text-[46px]">
        {tCat(`${category.key}.name`)}
      </h1>
      <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-ink-soft">
        {tCat(`${category.key}.description`)}
      </p>

      {items.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-line bg-stone p-8">
          <p className="font-sans text-[15px] text-ink-soft">
            {t("emptyText")}
          </p>
          <a
            href={whatsappLink(site.phones[0].href)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center bg-ink px-6 py-3 font-sans text-[14px] font-medium text-paper hover:bg-brass"
          >
            {t("askWhatsapp")}
          </a>
        </div>
      )}
    </section>
  );
}

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Eyebrow from "@/components/Eyebrow";
import CategoryTile from "@/components/CategoryTile";
import { categories } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cataloguePage" });
  return { title: `${t("heading")} | Gill Furniture`, description: t("body") };
}

export default async function CataloguePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cataloguePage");
  const tCat = await getTranslations("categories");

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h1 className="mt-1 font-display text-[36px] font-medium text-ink sm:text-[46px]">
        {t("heading")}
      </h1>
      <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-ink-soft">
        {t("body")}
      </p>

      <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
  );
}

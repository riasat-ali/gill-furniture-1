import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloatButton from "@/components/WhatsAppFloatButton";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/site-config";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gill-furniture.vercel.app";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: "Gill Furniture",
      type: "website",
      locale,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "Gill Furniture",
    image: `${SITE_URL}/favicon.ico`,
    telephone: site.phones.map((p) => `+${p.href}`),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kew",
      addressRegion: "Gauteng",
      addressCountry: "ZA",
    },
    areaServed: "Johannesburg",
    sameAs: [site.tiktok.url],
    priceRange: "$$",
  };

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloatButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

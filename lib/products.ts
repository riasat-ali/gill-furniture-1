import { categories } from "./site-config";

export type Product = {
  slug: string;
  categorySlug: string;
  /** Paths under /public. Empty array falls back to the placeholder swatch
   * until real photos are supplied. */
  images: string[];
};

export const products: Product[] = [
  // Kitchen Cabinets
  {
    slug: "red-gloss-kitchen-unit",
    categorySlug: "kitchen-cabinets",
    images: [
      "/images/red-gloss-kitchen-unit-2.jpg",
      "/images/red-gloss-kitchen-unit-1.jpg",
    ],
  },
  {
    slug: "grey-gloss-kitchen-range",
    categorySlug: "kitchen-cabinets",
    images: ["/images/grey-gloss-kitchen-range-1.jpg"],
  },
  {
    slug: "light-oak-kitchen-units",
    categorySlug: "kitchen-cabinets",
    images: ["/images/light-oak-kitchen-units-1.jpg"],
  },
  {
    slug: "matte-black-kitchen-range",
    categorySlug: "kitchen-cabinets",
    images: ["/images/matte-black-kitchen-range-1.jpg"],
  },
  {
    slug: "taupe-kitchen-pantry-set",
    categorySlug: "kitchen-cabinets",
    images: ["/images/taupe-kitchen-pantry-set-1.jpg"],
  },
  {
    slug: "white-kitchen-pantry-unit",
    categorySlug: "kitchen-cabinets",
    images: [
      "/images/white-kitchen-pantry-unit-1.jpg",
      "/images/white-kitchen-pantry-unit-2.jpg",
    ],
  },
  {
    slug: "cream-kitchen-unit",
    categorySlug: "kitchen-cabinets",
    images: ["/images/cream-kitchen-unit-1.jpg"],
  },
  {
    slug: "mocha-wrapped-kitchen-set",
    categorySlug: "kitchen-cabinets",
    images: ["/images/mocha-wrapped-kitchen-set-1.jpg"],
  },
  {
    slug: "cream-pantry-kitchen-set",
    categorySlug: "kitchen-cabinets",
    images: ["/images/cream-pantry-kitchen-set-1.jpg"],
  },
  {
    slug: "white-pantry-wine-rack-kitchen",
    categorySlug: "kitchen-cabinets",
    images: [
      "/images/white-pantry-wine-rack-kitchen-1.jpg",
      "/images/white-pantry-wine-rack-kitchen-2.jpg",
    ],
  },
  {
    slug: "white-pantry-open-shelf-kitchen",
    categorySlug: "kitchen-cabinets",
    images: ["/images/white-pantry-open-shelf-kitchen-1.jpg"],
  },
  {
    slug: "mirrored-taupe-kitchen-suite",
    categorySlug: "kitchen-cabinets",
    images: ["/images/mirrored-taupe-kitchen-suite-1.jpg"],
  },
  {
    slug: "matte-black-kitchen-open-shelving",
    categorySlug: "kitchen-cabinets",
    images: ["/images/matte-black-kitchen-open-shelving-1.jpg"],
  },
  {
    slug: "light-oak-wide-kitchen-run",
    categorySlug: "kitchen-cabinets",
    images: ["/images/light-oak-wide-kitchen-run-1.jpg"],
  },

  // Wardrobes
  {
    slug: "five-door-wardrobe",
    categorySlug: "wardrobes",
    images: [
      "/images/five-door-wardrobe-2.jpg",
      "/images/five-door-wardrobe-1.jpg",
    ],
  },

  // TV Units
  {
    slug: "marble-slat-tv-unit",
    categorySlug: "tv-units",
    images: ["/images/marble-slat-tv-unit-1.jpg"],
  },
  {
    slug: "wood-slat-floating-tv-unit",
    categorySlug: "tv-units",
    images: ["/images/wood-slat-floating-tv-unit-1.jpg"],
  },
  {
    slug: "marble-tv-wall-led",
    categorySlug: "tv-units",
    images: ["/images/marble-tv-wall-led-1.jpg"],
  },
  {
    slug: "grey-slat-marble-tv-unit",
    categorySlug: "tv-units",
    images: ["/images/grey-slat-marble-tv-unit-1.jpg"],
  },
  {
    slug: "bedroom-wood-slat-tv-unit",
    categorySlug: "tv-units",
    images: ["/images/bedroom-wood-slat-tv-unit-1.jpg"],
  },
  {
    slug: "marble-slat-tv-concept-angle",
    categorySlug: "tv-units",
    images: ["/images/marble-slat-tv-concept-angle-1.jpg"],
  },
  {
    slug: "marble-slat-tv-concept-symmetric",
    categorySlug: "tv-units",
    images: ["/images/marble-slat-tv-concept-symmetric-1.jpg"],
  },
  {
    slug: "waterfall-tv-open-shelf-unit",
    categorySlug: "tv-units",
    images: ["/images/waterfall-tv-open-shelf-unit-1.jpg"],
  },
  {
    slug: "wood-panel-slat-tv-console",
    categorySlug: "tv-units",
    images: ["/images/wood-panel-slat-tv-console-1.jpg"],
  },
  {
    slug: "dark-marble-slat-tv-balcony",
    categorySlug: "tv-units",
    images: ["/images/dark-marble-slat-tv-balcony-1.jpg"],
  },

  // Custom Furniture
  {
    slug: "custom-shelving",
    categorySlug: "custom-furniture",
    images: ["/images/custom-shelving-1.jpg"],
  },
];

export function getProductsByCategory(categorySlug: string) {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** "shaker-kitchen-cabinet" -> "shakerKitchenCabinet", to match the
 * camelCase keys used under the "products" namespace in messages/*.json. */
export function productKey(slug: string): string {
  return slug.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
}

export type LocalizedProduct = {
  slug: string;
  categorySlug: string;
  images: string[];
  name: string;
  price: string;
  dimensions: string;
  description: string;
  categoryName: string;
};

/** Merges a Product with its translated text. `t` should be scoped to the
 * "products" namespace and `tCat` to the "categories" namespace (both from
 * next-intl's getTranslations/useTranslations). */
export function localizeProduct(
  p: Product,
  t: (key: string) => string,
  tCat: (key: string) => string,
): LocalizedProduct {
  const key = productKey(p.slug);
  const category = categories.find((c) => c.slug === p.categorySlug);
  return {
    slug: p.slug,
    categorySlug: p.categorySlug,
    images: p.images,
    name: t(`${key}.name`),
    price: t(`${key}.price`),
    dimensions: t(`${key}.dimensions`),
    description: t(`${key}.description`),
    categoryName: category ? tCat(`${category.key}.name`) : "",
  };
}

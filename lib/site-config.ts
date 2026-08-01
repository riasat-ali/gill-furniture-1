export const site = {
  name: "Gill Furniture",
  tagline: "Custom-made furniture, built to your space",
  location: "Kew, Johannesburg",
  email: "gillfurniture@gmail.com",
  phones: [
    { label: "Sales", number: "074 962 0742", href: "27749620742" },
    { label: "Enquiries", number: "073 222 2662", href: "27732222662" },
  ],
  tiktok: {
    handle: "@gillfurniturecutandedg",
    url: "https://www.tiktok.com/@gillfurniturecutandedg",
  },
  whatsappDefaultMessage:
    "Hi Gill Furniture, I'd like to ask about your furniture.",
};

export function whatsappLink(href: string, message?: string) {
  const text = encodeURIComponent(message ?? site.whatsappDefaultMessage);
  return `https://wa.me/${href}?text=${text}`;
}

export const navLinks = [
  { key: "catalogue", href: "/catalogue" },
  { key: "customFurniture", href: "/custom-furniture" },
  { key: "gallery", href: "/gallery" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export const footerLinks = [
  { key: "home", href: "/" },
  ...navLinks,
] as const;

// Category text (name/description) lives in messages/*.json under the
// "categories" namespace, keyed by `key` below. `image` is a representative
// photo for the category tile — null falls back to the placeholder swatch.
export const categories = [
  {
    slug: "kitchen-cabinets",
    key: "kitchenCabinets",
    image: "/images/grey-gloss-kitchen-range-1.jpg",
  },
  {
    slug: "wardrobes",
    key: "wardrobes",
    image: "/images/five-door-wardrobe-2.jpg",
  },
  {
    slug: "tv-units",
    key: "tvUnits",
    image: "/images/marble-tv-wall-led-1.jpg",
  },
  {
    slug: "custom-furniture",
    key: "customFurniture",
    image: "/images/custom-shelving-1.jpg",
  },
] as const;

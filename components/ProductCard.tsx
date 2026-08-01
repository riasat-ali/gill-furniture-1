import { Link } from "@/i18n/navigation";
import Photo from "./Photo";
import type { LocalizedProduct } from "@/lib/products";

export default function ProductCard({
  product,
  index = 0,
}: {
  product: LocalizedProduct;
  index?: number;
}) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="corner-mark group block border border-line bg-paper"
    >
      <Photo src={product.images[0]} alt={product.name} seed={index} />
      <div className="p-5">
        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          {product.categoryName}
        </p>
        <h3 className="mt-1.5 font-display text-[19px] font-medium text-ink">
          {product.name}
        </h3>
        <p className="mt-2 font-sans text-[14px] text-ink-soft">
          {product.price}
        </p>
      </div>
    </Link>
  );
}

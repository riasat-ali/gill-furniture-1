import { Link } from "@/i18n/navigation";
import Photo from "./Photo";

export default function CategoryTile({
  name,
  slug,
  description,
  image,
  index = 0,
}: {
  name: string;
  slug: string;
  description: string;
  image?: string | null;
  index?: number;
}) {
  return (
    <Link href={`/catalogue/${slug}`} className="corner-mark group block">
      <Photo src={image} alt={name} ratio="5/4" seed={index} />
      <div className="mt-4">
        <h3 className="font-display text-[20px] font-medium text-ink transition-colors group-hover:text-brass">
          {name}
        </h3>
        <p className="mt-1 font-sans text-[14px] text-ink-soft">
          {description}
        </p>
      </div>
    </Link>
  );
}

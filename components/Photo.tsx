import Image from "next/image";
import MediaSwatch from "./MediaSwatch";

export default function Photo({
  src,
  alt,
  ratio = "4/3",
  seed = 0,
  className = "",
  sizes = "(min-width: 1024px) 500px, 100vw",
  priority = false,
}: {
  src?: string | null;
  alt: string;
  ratio?: string;
  seed?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!src) {
    return <MediaSwatch seed={seed} ratio={ratio} className={className} />;
  }

  return (
    <div
      className={`relative overflow-hidden bg-stone ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}

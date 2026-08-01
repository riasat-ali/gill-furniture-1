const TONES = [
  { base: "#efeae0", grain: "#e0d8c8" },
  { base: "#e9e4d8", grain: "#d8cfba" },
  { base: "#eee7da", grain: "#ded2b8" },
];

export default function MediaSwatch({
  seed = 0,
  ratio = "4/3",
  className = "",
}: {
  seed?: number;
  ratio?: string;
  className?: string;
}) {
  const tone = TONES[seed % TONES.length];
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, background: tone.base }}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-60"
        preserveAspectRatio="none"
        viewBox="0 0 100 75"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M ${-10 + i * 14} 0 L ${-10 + i * 14 + 40} 75`}
            stroke={tone.grain}
            strokeWidth="1.4"
          />
        ))}
      </svg>
      <span
        className="absolute bottom-3 right-3 font-display text-[11px] tracking-[0.2em] uppercase"
        style={{ color: "rgba(23,22,15,0.35)" }}
      >
        Gill
      </span>
    </div>
  );
}

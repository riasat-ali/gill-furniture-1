export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="tick font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-brass">
      {children}
    </p>
  );
}

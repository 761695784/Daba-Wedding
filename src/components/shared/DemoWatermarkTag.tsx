export function DemoWatermarkTag({
  label = "Visuel temporaire",
  tone = "dark",
  className = "",
}: {
  label?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.16em] backdrop-blur-md ${
        tone === "dark"
          ? "border border-champagne-clair/30 bg-bordeaux-nuit/70 text-champagne-clair"
          : "border border-bordeaux/15 bg-blanc/88 text-brun"
      } ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
      {label}
    </span>
  );
}

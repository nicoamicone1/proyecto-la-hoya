export default function SectionHeading({
  kicker,
  title,
  intro,
  align = "left",
}: {
  kicker?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  const alignCls = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {kicker && (
        <p className="text-sm font-semibold uppercase tracking-widest text-clay-600">
          {kicker}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-pine-950 sm:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-pine-800">{intro}</p>
      )}
    </div>
  );
}

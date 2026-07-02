export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left";
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-widest text-magenta">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
      {description && <p className="text-base text-navy/70">{description}</p>}
    </div>
  );
}

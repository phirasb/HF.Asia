export default function GradientTile({
  gradient,
  className = "",
  label,
}: {
  gradient: string;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-10 w-10 text-white/80"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10 42c8-14 22-24 40-24s32 10 40 24c-10-5-22-8-40-8s-30 3-40 8z" />
        <path d="M46 46 30 78l4 2 14-26 2 26h4l2-26 14 26 4-2-16-32z" opacity="0.85" />
      </svg>
      {label && (
        <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-navy">
          {label}
        </span>
      )}
    </div>
  );
}

import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants: Record<string, string> = {
  primary:
    "bg-navy text-white hover:bg-purple transition-colors",
  secondary:
    "sunset-gradient text-white hover:opacity-90 transition-opacity",
  ghost:
    "border border-navy/20 text-navy hover:border-navy hover:bg-navy/5 transition-colors",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

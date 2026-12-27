import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  primary:
    "focus-ring bg-pine-fill text-on-pine hover:bg-pine-fill-deep disabled:bg-lock-wash disabled:text-lock disabled:opacity-100",
  quiet:
    "focus-ring border border-line bg-paper-raised text-ink hover:border-pine/40 hover:bg-paper-2 disabled:text-lock disabled:opacity-100",
  light: "focus-ring-light bg-paper-raised text-pine hover:bg-paper-2 disabled:text-lock disabled:opacity-100",
  inverse:
    "focus-ring-light border border-on-pine-quiet bg-transparent text-on-pine hover:bg-white/10 disabled:opacity-40",
};

const base =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-[color,background-color,border-color] duration-200 ease-out disabled:cursor-not-allowed";

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

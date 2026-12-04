import Link from "next/link";
import type { ReactNode, AnchorHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost" | "quiet";

const base =
  "group relative inline-flex items-center gap-2 overflow-hidden rounded-full text-sm font-medium transition-[background-color,border-color,color,box-shadow] duration-300 ease-[var(--ease-out)] focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "h-12 px-6 bg-ink text-[#0b0b10] hover:shadow-[0_0_0_6px_rgba(139,124,255,0.18),0_12px_40px_-10px_rgba(139,124,255,0.65)]",
  ghost: "h-12 px-6 border border-line-strong text-ink hover:border-accent/70 hover:bg-accent/10",
  quiet: "h-10 px-4 text-ink-2 hover:text-ink",
};

/** Shared button/link visual. External links open in a new tab with a trailing arrow. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  external,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  const cls = [base, variants[variant], className].filter(Boolean).join(" ");
  const inner = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-full"
        />
      )}
      <span className="relative">{children}</span>
      <span className="relative transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon ?? <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />}
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

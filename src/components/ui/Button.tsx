import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display text-[14.5px] font-semibold transition-all duration-200";

const variants: Record<Variant, string> = {
  // Neon pink in dark, royal blue in light. The glow is what reads as neon —
  // the fill itself stays deep enough for white type to clear AA.
  primary:
    "bg-accent-fill text-onaccent shadow-cta hover:bg-accent-fill-hot hover:shadow-cta-hot motion-safe:hover:-translate-y-px active:translate-y-0",
  // Dark transparent surface with a restrained border.
  secondary:
    "border border-line bg-raised/60 text-ink hover:border-accent-edge hover:text-accent motion-safe:hover:-translate-y-px active:translate-y-0",
};

export function Button({ variant = "primary", icon, children, className = "", ...rest }: Props) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {icon && (
        <span className="transition-transform duration-200 group-hover:translate-x-0.5">{icon}</span>
      )}
    </a>
  );
}

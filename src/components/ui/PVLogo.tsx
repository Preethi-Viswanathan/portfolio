import { useId } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * PV monogram — Preethi Viswanathan.
 *
 * Drawn as geometry, not type: the P's stem doubles as the V's left arm, so the
 * two letters share a stroke and read as one mark. The stem and bowl use the
 * primary type colour; the V runs a pink → violet gradient, which is what makes
 * the second letter legible at 24px.
 *
 * The gradient id is scoped with useId() so the mark can render more than once
 * (navbar and footer) without the two definitions colliding.
 *
 * Re-proof at 24 / 30 / 40px after any edit to this geometry.
 */
export function PVLogo({ size = 32 }: { size?: number }) {
  // useId() emits colons, which are hostile inside a url(#…) reference.
  const gid = `pv-grad-${useId().replace(/:/g, "")}`;

  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="Preethi Viswanathan"
      className="shrink-0 overflow-visible"
    >
      <defs>
        <linearGradient id={gid} x1="8" y1="9" x2="24" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="rgb(var(--c-accent))" />
          <stop offset="1" stopColor="rgb(var(--c-violet))" />
        </linearGradient>
      </defs>

      {/* Rounded container */}
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="8.5"
        className="fill-raised stroke-line-soft transition-colors duration-200"
        strokeWidth="1.5"
      />

      {/* P stem — the V's left arm continues from its foot */}
      <path
        d="M9.5 8V18.5"
        className="stroke-ink transition-colors duration-200"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* P bowl */}
      <path
        d="M9.5 8H16a3.6 3.6 0 0 1 0 7.2H9.5"
        className="stroke-ink transition-colors duration-200"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* V — drawn as one stroke from the stem's foot, pink → violet */}
      <path
        d="M9.5 18.5L15.5 25L22.5 10.5"
        stroke={`url(#${gid})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

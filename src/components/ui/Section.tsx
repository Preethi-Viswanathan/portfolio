import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, reveal } from "@/lib/motion";

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`border-t border-line py-sect ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/**
 * 01 · SECTION TITLE ───────── consistent across all four sections.
 * Number in the accent, title on a neon `.title-plate`, rule fading through
 * violet. The index stays outside the h2 so the heading's accessible name is
 * just the label, not "01 Selected Work".
 */
export function SectionHeading({
  index,
  label,
  action,
}: {
  index: string;
  label: string;
  /** Optional trailing link, e.g. "View detailed experience →". */
  action?: ReactNode;
}) {
  return (
    <motion.div {...reveal} variants={fadeUp()} className="mb-comp flex items-center gap-4">
      <span className="font-mono text-[13px] font-medium text-accent">{index}</span>
      <h2 className="title-plate font-display text-[19px] font-bold uppercase tracking-[0.1em] text-ink sm:text-[21px]">
        {label}
      </h2>
      <span
        className="h-px flex-1"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgb(var(--c-line-violet)) 0%, rgb(var(--c-line) / 0.6) 100%)",
        }}
      />
      {action}
    </motion.div>
  );
}

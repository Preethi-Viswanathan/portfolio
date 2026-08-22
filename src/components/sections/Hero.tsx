import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { primaryKeywords, profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { TechIcon } from "@/components/ui/TechIcon";
import { fadeUp, stagger } from "@/lib/motion";

/**
 * Hero composition
 *   desktop — copy in column 1, portrait in column 2
 *   mobile  — designation → name → positioning → photo → keywords → CTA → years
 *
 * DOM order matches the mobile reading order; the desktop layout comes purely
 * from grid placement, so no order/`display:contents` juggling is needed.
 *
 * `overflow-x-clip` guards the page against the portrait's edge labels, which
 * intentionally sit outside the frame on desktop. It clips horizontally without
 * creating a scroll container, so nothing vertical is affected.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="overflow-x-clip border-b border-line pb-14 pt-28 md:pb-16 md:pt-32"
    >
      <motion.div
        variants={stagger(0.07, 0.1)}
        initial="hidden"
        animate="visible"
        className="wrap flex flex-col gap-comp lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_auto] lg:items-start lg:gap-x-16 lg:gap-y-comp"
      >
        {/* ── Identity ─────────────────────────── col 1 / row 1 */}
        <div className="lg:col-start-1 lg:row-start-1">
          {/* Designation — the second thing a recruiter should register */}
          <motion.div variants={fadeUp(0, 8)} className="flex items-center gap-3">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-node"
              aria-hidden
            />
            <p
              className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.12em] text-tech sm:text-[13.5px]"
              style={{ textShadow: "0 0 18px rgb(var(--c-accent) / 0.35)" }}
            >
              {profile.role}
            </p>
            <span
              className="hidden h-px w-12 sm:block"
              aria-hidden
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgb(var(--c-accent) / 0.7), transparent)",
              }}
            />
          </motion.div>

          <motion.h1
            variants={fadeUp()}
            className="mt-gap font-display text-[46px] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink sm:text-[58px] lg:text-[70px]"
          >
            {profile.name}
            <span className="grad-name block">{profile.lastName}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp()}
            className="mt-rel max-w-lg text-[17px] leading-relaxed text-muted sm:text-[19px]"
          >
            {profile.positioning}
          </motion.p>
        </div>

        {/* ── Portrait ─────────────────── col 2 / spans both rows */}
        <div className="mx-auto w-full max-w-[260px] sm:max-w-[290px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none lg:pt-2">
          <ProfilePhoto />
        </div>

        {/* ── Specialism & actions ─────────────── col 1 / row 2 */}
        <div className="lg:col-start-1 lg:row-start-2">
          <motion.ul variants={fadeUp(0, 8)} className="flex max-w-xl flex-wrap gap-2.5">
            {primaryKeywords.map((keyword) => (
              <li key={keyword} className="key-pill">
                <TechIcon name={keyword} size={14} className="shrink-0 text-accent" />
                {keyword}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp(0, 8)} className="mt-comp flex flex-wrap items-center gap-3">
            <Button href="#work" icon={<ArrowRight size={16} />}>
              View My Work
            </Button>
            <Button
              href={profile.resumeUrl}
              download
              variant="secondary"
              icon={<Download size={16} />}
            >
              Download Resume
            </Button>
          </motion.div>

          <motion.p
            variants={fadeUp(0, 8)}
            className="mt-comp flex items-baseline gap-2.5 text-[14.5px] text-muted"
          >
            <span className="font-display text-[26px] font-extrabold leading-none tracking-tight text-accent">
              5+
            </span>
            Years Enterprise Experience
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { photoLabels } from "@/data/profile";
import { TechIcon } from "@/components/ui/TechIcon";
import { fadeLabel, fadePhoto, microFloat, stagger } from "@/lib/motion";

/**
 * The hero visual: portrait, ambient glow and four technology labels.
 *
 * The asset is pre-cropped — the source photo's black surround and multicolour
 * frame were removed and the backdrop blended toward the palette. No CSS
 * transform, no filter and no recolouring is applied over her face.
 *
 * Desktop: labels sit at the frame's edges, clear of the face, drifting
 *          continuously via `microFloat`. This is the composition's only loop —
 *          the dashed orbit ring that used to rotate here was removed, because
 *          two competing loops around one portrait read as noise.
 * Mobile:  they collapse to a static 2×2 grid beneath the portrait. Drift is
 *          desktop-only: inside grid cells it looks like broken layout.
 */

/**
 * Desktop placement. Vertical positions were chosen against the crop: the face
 * occupies roughly 30–70% horizontally and 15–50% vertically, so every label
 * sits at an outer edge and none of them can cover it.
 */
const PLACEMENT = [
  "-top-5 left-3",        // Playwright     — above the frame
  "top-[25%] -right-7",   // TypeScript     — right edge, beside the hair
  "top-[47%] -left-16",   // API Automation — left edge, beside the shoulder
  "bottom-[13%] -right-4", // CI/CD         — lower right
];

export function ProfilePhoto() {
  const reduced = useReducedMotion();

  return (
    <motion.figure variants={stagger(0.09)} className="group relative w-full">
      {/* ── Photo box — everything below is positioned against the frame ── */}
      <div className="relative">
        {/* Ambient separation glow. Dark identity only; the light theme keeps
            the original flat Soft Blue treatment. */}
        <div aria-hidden className="pointer-events-none absolute -inset-8 -z-10 hidden dark:block">
          <div
            className="absolute left-[-6%] top-[2%] h-[70%] w-[80%] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgb(var(--c-accent) / 0.22) 0%, transparent 68%)",
            }}
          />
          <div
            className="absolute bottom-[0%] right-[-6%] h-[70%] w-[80%] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgb(var(--c-violet) / 0.22) 0%, transparent 68%)",
            }}
          />
        </div>

        {/* Frame */}
        <motion.div
          variants={fadePhoto()}
          className="relative overflow-hidden rounded-photo border border-line-soft bg-raised shadow-glow transition-[transform,box-shadow] duration-200 motion-safe:group-hover:-translate-y-0.5"
        >
          <picture>
            <source srcSet="/preethi-profile.webp" type="image/webp" />
            <img
              src="/preethi-profile.jpg"
              alt="Professional portrait of Preethi Viswanathan"
              width={640}
              height={800}
              fetchPriority="high"
              decoding="async"
              className="block aspect-[4/5] w-full object-cover"
            />
          </picture>
        </motion.div>

        {/* Technology accents — desktop, positioned at the frame's edges.
            These carry the composition's continuous motion. */}
        <ul aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          {photoLabels.map((label, i) => (
            <motion.li
              key={label}
              variants={fadeLabel}
              {...microFloat(i, reduced)}
              style={{ willChange: reduced ? undefined : "transform" }}
              className={`absolute flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-line-soft bg-raised/85 px-2.5 py-1.5 font-mono text-[11px] text-ink shadow-lift backdrop-blur-sm ${PLACEMENT[i]}`}
            >
              <TechIcon name={label} size={12} className="text-accent" />
              {label}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Mobile — the same four accents as a compact 2×2 grid. Entrance only:
          drifting inside grid cells reads as a layout bug, not as motion. */}
      <ul aria-hidden className="mt-4 grid grid-cols-2 gap-2 lg:hidden">
        {photoLabels.map((label) => (
          <motion.li
            key={label}
            variants={fadeLabel}
            className="flex items-center gap-1.5 rounded-lg border border-line-soft bg-raised/60 px-2.5 py-1.5 font-mono text-[10.5px] text-ink"
          >
            <TechIcon name={label} size={11} className="shrink-0 text-accent" />
            <span className="truncate">{label}</span>
          </motion.li>
        ))}
      </ul>

      {/* One small contextual detail */}
      <figcaption className="mt-4 flex items-center justify-center gap-2 lg:justify-start">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-node" aria-hidden />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Payoda Technologies · Chennai
        </span>
      </figcaption>
    </motion.figure>
  );
}

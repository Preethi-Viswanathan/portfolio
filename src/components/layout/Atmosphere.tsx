import { motion, useReducedMotion } from "framer-motion";

/**
 * Ambient background for the dark identity.
 *
 * Five layers at most, and only three of them ever move:
 *   1. deep navy base ....... painted by `body` (index.css)
 *   2. soft pink glow ....... slow drift
 *   3. soft violet glow ..... slow drift, opposite direction
 *   4. ~18 faint particles .. very slow vertical breathing
 *   5. technical grid ....... static, almost invisible
 *
 * Everything is a radial-gradient or a transform — no blur filters, no canvas,
 * no particle library. The visitor should register atmosphere, not animation.
 *
 * Light mode keeps the original Soft Blue wash, so this whole layer is hidden
 * there rather than being restyled.
 */

/** Fixed placement — kept off the hero copy and away from the portrait's face. */
const PARTICLES = [
  { x: "8%", y: "18%", s: 2.5, d: 13, delay: 0.0, violet: false },
  { x: "16%", y: "62%", s: 2, d: 16, delay: 1.4, violet: true },
  { x: "23%", y: "88%", s: 3, d: 15, delay: 0.7, violet: false },
  { x: "31%", y: "34%", s: 2, d: 18, delay: 2.1, violet: true },
  { x: "38%", y: "72%", s: 2.5, d: 14, delay: 3.0, violet: false },
  { x: "45%", y: "12%", s: 2, d: 17, delay: 1.1, violet: true },
  { x: "52%", y: "48%", s: 2.5, d: 19, delay: 2.6, violet: false },
  { x: "58%", y: "82%", s: 2, d: 15, delay: 0.4, violet: true },
  { x: "64%", y: "26%", s: 3, d: 16, delay: 3.4, violet: false },
  { x: "70%", y: "58%", s: 2, d: 20, delay: 1.8, violet: true },
  { x: "76%", y: "9%", s: 2.5, d: 14, delay: 2.3, violet: false },
  { x: "81%", y: "76%", s: 2, d: 18, delay: 0.9, violet: true },
  { x: "86%", y: "40%", s: 2.5, d: 17, delay: 3.7, violet: false },
  { x: "90%", y: "92%", s: 2, d: 15, delay: 1.6, violet: true },
  { x: "94%", y: "22%", s: 3, d: 19, delay: 2.8, violet: false },
  { x: "12%", y: "44%", s: 2, d: 16, delay: 4.1, violet: true },
  { x: "48%", y: "94%", s: 2.5, d: 18, delay: 0.2, violet: false },
  { x: "68%", y: "68%", s: 2, d: 20, delay: 3.2, violet: true },
];

export function Atmosphere() {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden dark:block"
    >
      {/* Pink ambient glow */}
      <motion.div
        className="absolute -left-[12%] -top-[18%] h-[46rem] w-[46rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--c-accent) / 0.16) 0%, rgb(var(--c-accent) / 0.05) 42%, transparent 68%)",
          willChange: "transform",
        }}
        animate={reduced ? undefined : { x: [0, 34, 6, 0], y: [0, 18, 34, 0] }}
        transition={
          reduced ? undefined : { duration: 22, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Violet ambient glow — travels the other way, on its own clock */}
      <motion.div
        className="absolute -bottom-[22%] -right-[10%] h-[42rem] w-[42rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--c-violet) / 0.15) 0%, rgb(var(--c-violet) / 0.05) 44%, transparent 70%)",
          willChange: "transform",
        }}
        animate={reduced ? undefined : { x: [0, -28, -8, 0], y: [0, -22, -36, 0] }}
        transition={
          reduced ? undefined : { duration: 26, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* A third, much fainter pink pool keeps the mid-page from going flat */}
      <div
        className="absolute left-[46%] top-[40%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--c-accent) / 0.07) 0%, transparent 66%)",
        }}
      />

      {/* Particles — 18 of them, low opacity, barely moving */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className={`absolute rounded-full ${p.violet ? "bg-violet" : "bg-accent"}`}
          style={{
            left: p.x,
            top: p.y,
            width: p.s,
            height: p.s,
            opacity: p.violet ? 0.3 : 0.34,
          }}
          animate={reduced ? undefined : { y: [0, -14, 0], opacity: [0.14, 0.36, 0.14] }}
          transition={
            reduced
              ? undefined
              : { duration: p.d, delay: p.delay, repeat: Infinity, ease: "easeInOut" }
          }
        />
      ))}

      {/* Technical grid — static, and only just there */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--c-violet)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-violet)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 100% 70% at 50% 30%, #000 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 100% 70% at 50% 30%, #000 30%, transparent 78%)",
        }}
      />
    </div>
  );
}

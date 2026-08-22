import type { Variants } from "framer-motion";

/** One easing curve for the whole site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Travel easing for the career ball — accelerate, cross, settle. */
export const EASE_TRAVEL = [0.42, 0, 0.28, 1] as const;

/** Entrance: opacity + a short lift. Distance stays between 6–12px everywhere. */
export const fadeUp = (delay = 0, distance = 10): Variants => ({
  hidden: { opacity: 0, y: distance },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay, ease: EASE } },
});

/** Photo entrance — adds an almost imperceptible settle. */
export const fadePhoto = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 10, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay, ease: EASE },
  },
});

/**
 * Technology label beside the portrait: fades in, scales up a hair and lifts
 * into place. Entrance only — the micro-float loop is applied separately.
 */
export const fadeLabel: Variants = {
  hidden: { opacity: 0, y: 6, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EASE },
  },
};

/** Career node: settles in as the ball reaches it. */
export const nodePop = (delay = 0): Variants => ({
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, delay, ease: EASE },
  },
});

/** Career line: draws left → right. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
};

export const stagger = (staggerChildren = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Standard scroll-reveal props — same feel in every section, fires once. */
export const reveal = {
  initial: "hidden" as const,
  whileInView: "visible" as const,
  viewport: { once: true, margin: "-60px" },
};

/**
 * Micro-float loop for the four portrait labels. ~4px over 4–6s with a
 * per-label offset so they never move in unison. Returns `{}` under reduced
 * motion so the caller can spread it unconditionally.
 *
 * This is the portrait's only continuous motion — it replaced the dashed orbit
 * ring, so the labels themselves now carry the life the ring used to. Amplitude
 * stays inside ~8px: they must read as gently suspended, not as loose stickers.
 * Every label is positioned outside the photo frame, so no drift can reach her
 * face at any point in the cycle.
 */
export const microFloat = (index: number, reduced: boolean | null) =>
  reduced
    ? {}
    : {
        animate: {
          y: [0, -7, -2, -8, 0],
          x: [0, 4, 6, 2, 0],
        },
        transition: {
          duration: 8 + index * 1.3,
          delay: index * 0.45,
          repeat: Infinity,
          repeatType: "mirror" as const,
          ease: "easeInOut" as const,
          times: [0, 0.28, 0.52, 0.78, 1],
        },
      };

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { career } from "@/data/profile";
import { EASE_TRAVEL, drawLine, nodePop, reveal, stagger } from "@/lib/motion";

/**
 * Layer 1 of the Experience section — a left-to-right overview a recruiter can
 * read in seconds. The detailed roles remain below as layer 2.
 *
 * The animation runs exactly once, when the panel first enters the viewport:
 *
 *   1. the pink to violet line draws left to right          (~0.9s)
 *   2. a glowing node travels from the first step to the    (~2.2s, easeInOut)
 *      current role, brightening each step as it passes
 *   3. it then oscillates end to end along the line, forever, so the timeline
 *      keeps reading as live rather than finished
 *
 * The oscillation is deliberately slow (a ~9s round trip, eased at both ends)
 * and never dims a step again: `armed` is cleared when the first pass lands, so
 * every step stays lit and only the node itself moves. Under reduced motion the
 * whole thing is skipped and the node sits on the current role.
 *
 * Marker positions are measured rather than assumed, so the travelling node
 * lands exactly on each marker at any width, including inside the mobile rail.
 *
 * Nodes that map to a detailed role are real buttons that scroll to it.
 * Education and the specialisation period are hollow — they are not employment.
 */

const TRAVEL_DURATION = 2.2;
const TRAVEL_DELAY = 0.75;
/** One full there-and-back sweep once the first pass has landed. */
const OSCILLATE_DURATION = 9;

export function CareerFlow() {
  const reduced = useReducedMotion();

  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);

  /** Marker centres in px, relative to the track's left edge. */
  const [centres, setCentres] = useState<number[]>([]);
  /** Highest step the travelling node has reached. */
  const [reached, setReached] = useState(0);
  /** Steps only dim once we know the animation can actually run. */
  const [armed, setArmed] = useState(false);
  /** The first left-to-right pass has landed — hand over to the oscillation. */
  const [travelled, setTravelled] = useState(false);

  const played = useRef(false);
  const reachedRef = useRef(0);
  const x = useMotionValue(0);

  const inView = useInView(panelRef, { once: true, margin: "-80px" });
  const last = career.length - 1;

  // Measured before paint, so the steps never flash from lit to dim.
  //
  // Offsets, not getBoundingClientRect: the steps carry an entrance `scale()`
  // while they animate in, and a client rect would report those transformed
  // positions — which put the line and the travelling node ~40% short.
  // offsetLeft/offsetWidth are layout values, so they ignore transforms and are
  // correct from the very first paint.
  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const next = markerRefs.current.map((m) => {
        if (!m) return 0;
        let left = m.offsetWidth / 2;
        let node: HTMLElement | null = m;
        while (node && node !== track) {
          left += node.offsetLeft;
          node = node.offsetParent as HTMLElement | null;
        }
        return left;
      });
      if (next.length === career.length && next[last] > next[0]) {
        setCentres(next);
        if (!reduced && !played.current) setArmed(true);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [reduced, last]);

  useEffect(() => {
    if (played.current || centres.length !== career.length) return;

    // Reduced motion: no travel, no draw — the finished state, immediately.
    if (reduced) {
      played.current = true;
      x.set(centres[last]);
      setReached(last);
      setArmed(false);
      return;
    }
    if (!inView) return;

    played.current = true;
    x.set(centres[0]);

    const stop = x.on("change", (v) => {
      let i = reachedRef.current;
      while (i < last && v >= centres[i + 1] - 1) i += 1;
      if (i !== reachedRef.current) {
        reachedRef.current = i;
        setReached(i);
      }
    });

    const controls = animate(x, centres[last], {
      duration: TRAVEL_DURATION,
      delay: TRAVEL_DELAY,
      ease: EASE_TRAVEL,
      onComplete: () => {
        setArmed(false);
        setTravelled(true);
      },
    });

    return () => {
      stop();
      controls.stop();
    };
  }, [inView, centres, reduced, last, x]);

  // Endless sweep, end to end, once the first pass has landed. Re-created when
  // the measured centres change (resize, rail scroll-width change) so the node
  // always turns around exactly on the first and last markers.
  useEffect(() => {
    if (!travelled || reduced || centres.length !== career.length) return;

    const controls = animate(x, [centres[last], centres[0], centres[last]], {
      duration: OSCILLATE_DURATION,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 0.35,
    });

    return () => controls.stop();
  }, [travelled, reduced, centres, last, x]);

  // Reduced motion has no sweep to reposition it, so pin it on layout change.
  useEffect(() => {
    if (!played.current || !reduced || centres.length !== career.length) return;
    x.set(centres[last]);
  }, [centres, last, x, reduced]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    // Move focus for keyboard and screen-reader users, not just the viewport.
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };

  /** A step is lit once the travelling node has passed it. */
  const lit = (i: number) => !armed || reached >= i;
  const measured = centres.length === career.length;

  return (
    <motion.div
      {...reveal}
      variants={stagger(0.08)}
      ref={panelRef}
      className="panel mb-comp p-5 sm:p-6"
    >
      {/* Panel header */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="eyebrow font-medium text-accent">Experience Overview</p>
        <a
          href="#detailed-experience"
          className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors duration-200 hover:text-accent-hot"
        >
          <span className="hidden sm:inline">View detailed experience</span>
          <span className="sm:hidden">Details</span>
          <ArrowRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>
      </div>

      {/* Rail: horizontally scrollable on small screens, even grid on desktop */}
      <div className="rail -mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:overflow-visible sm:px-0">
        <div ref={trackRef} className="relative grid min-w-[600px] grid-cols-4 gap-4 sm:min-w-0">
          {/* Connecting line — spans marker centre to marker centre */}
          {measured && (
            <div
              aria-hidden
              className="pointer-events-none absolute top-[9px] h-px"
              style={{ left: centres[0], width: centres[last] - centres[0] }}
            >
              <div className="absolute inset-0 bg-line" />
              <motion.div
                className="absolute inset-0 origin-left"
                variants={reduced ? undefined : drawLine}
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgb(var(--c-accent)) 0%, rgb(var(--c-violet)) 100%)",
                  ...(reduced ? { scaleX: 1 } : null),
                }}
              />
            </div>
          )}

          {/* The travelling node */}
          {measured && (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute left-0 top-[9px] z-20"
              style={{ x, willChange: "transform" }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reduced ? 0 : 0.3,
                delay: reduced ? 0 : TRAVEL_DELAY - 0.15,
              }}
            >
              <span className="absolute -translate-x-1/2 -translate-y-1/2">
                <span className="block h-2.5 w-2.5 rounded-full bg-accent shadow-node" />
              </span>
            </motion.span>
          )}

          {career.map((step, i) => {
            const clickable = Boolean(step.target);
            const Node = clickable ? "button" : "div";

            return (
              <motion.div
                key={step.year + step.title}
                variants={nodePop(0.1 + i * 0.08)}
                className="relative"
              >
                <Node
                  {...(clickable
                    ? {
                        type: "button" as const,
                        onClick: () => scrollTo(step.target!),
                        "aria-label": `Jump to ${step.place} — ${step.title}`,
                      }
                    : {})}
                  className={`group block w-full rounded-md text-left ${
                    clickable ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  {/* Marker row — a fixed height keeps every centre on one line */}
                  <span className="flex h-[18px] items-center">
                    <span
                      ref={(el) => {
                        markerRefs.current[i] = el;
                      }}
                      className={`relative z-10 block rounded-full border-2 transition-all duration-300 ${
                        step.current
                          ? "h-[18px] w-[18px] border-accent bg-accent"
                          : step.kind === "role"
                            ? "h-3.5 w-3.5 border-violet bg-violet"
                            : "h-3.5 w-3.5 border-line bg-surface"
                      } ${step.current && lit(i) ? "shadow-node" : ""} ${
                        clickable ? "group-hover:border-accent-hot" : ""
                      }`}
                    />
                  </span>

                  {/* Step detail — brightens as the travelling node arrives */}
                  <motion.span
                    className="block"
                    animate={{ opacity: lit(i) ? 1 : 0.4 }}
                    transition={{ duration: reduced ? 0 : 0.35 }}
                  >
                    <span className="mt-3 block font-mono text-[12px] text-accent">
                      {step.year}
                    </span>
                    <span
                      className={`mt-1 block font-display text-[14.5px] font-semibold leading-snug transition-colors duration-200 ${
                        step.current
                          ? "text-accent"
                          : step.kind === "role"
                            ? "text-ink"
                            : "text-muted"
                      } ${clickable && !step.current ? "group-hover:text-accent" : ""}`}
                    >
                      {step.title}
                    </span>
                    <span className="mt-1 block text-[12.5px] leading-snug text-muted">
                      {step.place}
                    </span>
                    {step.current && (
                      <span className="mt-2 inline-block rounded border border-accent-edge bg-accent-soft px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-tech">
                        Current
                      </span>
                    )}
                  </motion.span>
                </Node>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

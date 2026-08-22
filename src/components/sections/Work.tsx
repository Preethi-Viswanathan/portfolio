import { motion } from "framer-motion";
import { CirclePlay, CodeXml, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { selectedWork } from "@/data/profile";
import { Section, SectionHeading } from "@/components/ui/Section";
import { fadeUp, reveal, stagger } from "@/lib/motion";

/**
 * Card marks. Presentation only — keyed to the three existing projects, so no
 * icon here introduces content that is not already in `profile.ts`.
 */
const MARKS: Record<string, LucideIcon> = {
  "Enterprise Playwright Framework": CirclePlay,
  "Hybrid UI + API Automation": CodeXml,
  "CI/CD Quality Gates": ShieldCheck,
};

export function Work() {
  return (
    <Section id="work">
      <SectionHeading index="01" label="Selected Work" />

      <motion.div {...reveal} variants={stagger()} className="grid gap-4 md:grid-cols-3">
        {selectedWork.map((item) => {
          const Mark = MARKS[item.title] ?? CodeXml;

          return (
            <motion.article
              key={item.title}
              variants={fadeUp()}
              className="card group flex flex-col p-6 transition-all duration-200 hover:border-accent-edge hover:shadow-glow motion-safe:hover:-translate-y-0.5"
            >
              <span
                className="grid h-11 w-11 place-items-center rounded-xl border border-line-violet bg-accent-soft text-accent transition-colors duration-200 group-hover:border-accent-edge"
                aria-hidden
              >
                <Mark size={19} strokeWidth={1.9} />
              </span>

              <h3 className="mt-5 font-display text-[20px] font-bold leading-snug tracking-tight text-ink">
                {item.title}
              </h3>

              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{item.text}</p>

              {item.metric && (
                <p className="mt-5 self-start rounded-lg border border-accent-edge bg-accent-soft px-3 py-1.5 font-mono text-[12px] font-medium text-tech">
                  {item.metric}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {item.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}

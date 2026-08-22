import { motion } from "framer-motion";
import { experience } from "@/data/profile";
import { Section, SectionHeading } from "@/components/ui/Section";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import { CareerFlow } from "./CareerFlow";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading index="02" label="Experience" />

      {/* Layer 1 — quick scan */}
      <CareerFlow />

      {/* Layer 2 — detail */}
      <motion.div
        {...reveal}
        variants={stagger(0.1)}
        id="detailed-experience"
        className="relative scroll-mt-28 pt-comp"
      >
        <span
          aria-hidden
          className="absolute left-[5px] top-[3.5rem] hidden h-[calc(100%-4.75rem)] w-px sm:block"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgb(var(--c-accent) / 0.5) 0%, rgb(var(--c-line)) 100%)",
          }}
        />

        <div className="space-y-comp">
          {experience.map((role) => (
            <motion.article
              key={role.id}
              id={role.id}
              variants={fadeUp()}
              className="relative scroll-mt-28 focus:outline-none sm:pl-10"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-[13px] hidden h-[11px] w-[11px] rounded-full border-2 sm:block ${
                  role.current ? "border-accent bg-accent shadow-node" : "border-line bg-surface"
                }`}
              />

              {/* items-center, not items-baseline: the company name now sits
                  on a padded chip, and baseline alignment would drop the badge
                  and the period out of line with it. */}
              <div className="flex max-w-2xl flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="title-chip font-display text-[21px] font-bold tracking-tight text-ink">
                  {role.company}
                </h3>
                {role.current && (
                  <span className="rounded border border-accent-edge bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-tech">
                    Current
                  </span>
                )}
                <span className="ml-auto font-mono text-[12.5px] text-muted">{role.period}</span>
              </div>

              <p className="mt-1.5 text-[15.5px] font-medium text-accent">{role.role}</p>

              <ul className="mt-3 max-w-2xl space-y-1.5">
                {role.lines.map((line) => (
                  <li key={line} className="text-[15px] leading-relaxed text-muted">
                    {line}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {role.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

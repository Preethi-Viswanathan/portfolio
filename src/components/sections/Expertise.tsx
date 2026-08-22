import { motion } from "framer-motion";
import { expertise } from "@/data/profile";
import { Section, SectionHeading } from "@/components/ui/Section";
import { fadeUp, reveal, stagger } from "@/lib/motion";

export function Expertise() {
  return (
    <Section id="expertise">
      <SectionHeading index="03" label="Expertise" />

      <motion.div
        {...reveal}
        variants={stagger()}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {expertise.map((group) => (
          <motion.div
            key={group.title}
            variants={fadeUp()}
            className="card p-5 transition-colors duration-200 hover:border-accent-edge"
          >
            <h3 className="eyebrow font-medium text-accent">{group.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item, i) => (
                <li
                  key={item}
                  className={`text-[15.5px] tracking-tight ${
                    i === 0 ? "font-display font-semibold text-ink" : "text-muted"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { fadeUp, reveal, stagger } from "@/lib/motion";

const links = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "in/preethi-viswanathan", href: profile.linkedin },
  { icon: Github, label: "GitHub", value: "Preethi-Viswanathan", href: profile.github },
];

export function AboutContact() {
  return (
    <Section id="about">
      <SectionHeading index="04" label="About" />

      <motion.div
        {...reveal}
        variants={stagger(0.1)}
        className="grid gap-comp lg:grid-cols-2 lg:gap-16"
      >
        <motion.div variants={fadeUp()}>
          <p className="max-w-xl text-[17.5px] leading-relaxed text-ink">{profile.about}</p>
          <p className="mt-rel font-mono text-[12.5px] text-muted">
            {profile.location} · Open to automation leadership roles
          </p>
        </motion.div>

        <motion.div variants={fadeUp()}>
          <h3 className="title-chip font-display text-[24px] font-bold tracking-tight text-ink">
            Let’s connect
          </h3>

          <ul className="mt-rel divide-y divide-line border-y border-line">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <link.icon
                    size={17}
                    className="shrink-0 text-muted transition-colors duration-200 group-hover:text-accent"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
                      {link.label}
                    </span>
                    <span className="mt-0.5 block truncate text-[15px] text-ink decoration-accent-edge underline-offset-4 transition-colors duration-200 group-hover:text-accent group-hover:underline">
                      {link.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto shrink-0 text-line transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-comp">
            <Button href={profile.resumeUrl} download icon={<Download size={16} />}>
              Download Resume
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

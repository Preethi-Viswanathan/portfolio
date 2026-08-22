import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { PVLogo } from "@/components/ui/PVLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { EASE } from "@/lib/motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-canvas/80 backdrop-blur-md transition-colors duration-200 ${
        scrolled ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="wrap flex h-[68px] items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Preethi Viswanathan — back to top"
          className="group flex items-center gap-3"
        >
          <PVLogo size={34} />
          <span className="hidden leading-none sm:block">
            <span className="block font-display text-[15px] font-extrabold uppercase tracking-[0.16em] text-ink transition-colors duration-200 group-hover:text-accent">
              Preethi
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {profile.lastName}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[14.5px] font-medium text-muted transition-colors duration-200 hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.resumeUrl}
            download
            className="hidden items-center gap-2 rounded-xl border border-line bg-raised/60 px-4 py-2.5 font-display text-[13.5px] font-semibold text-ink transition-all duration-200 hover:border-accent-edge hover:text-accent md:inline-flex"
          >
            Download Resume
            <Download size={14} />
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg border border-line bg-raised/60 p-2 text-ink md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden border-t border-line bg-canvas md:hidden"
          >
            <ul className="wrap flex flex-col py-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-[15.5px] font-medium text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="py-3">
                <a
                  href={profile.resumeUrl}
                  download
                  className="flex items-center justify-center gap-2 rounded-xl bg-accent-fill px-4 py-3 text-center font-display text-sm font-semibold text-onaccent shadow-cta"
                >
                  Download Resume
                  <Download size={15} />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

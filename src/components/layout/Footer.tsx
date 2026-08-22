import { profile } from "@/data/profile";
import { PVLogo } from "@/components/ui/PVLogo";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="wrap flex flex-col items-center justify-between gap-4 sm:flex-row">
        <PVLogo size={28} />
        <p className="font-mono text-[12px] text-muted">
          © {new Date().getFullYear()} · {profile.role}
        </p>
        <a
          href="#top"
          className="font-mono text-[12px] text-muted transition-colors hover:text-accent"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

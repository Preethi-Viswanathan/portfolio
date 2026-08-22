import { Boxes, Braces, Drama, FlaskConical, InfinityIcon, Webhook } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Icon for a technology name. Presentation only — the names themselves live in
 * `profile.ts`, so adding an icon here never adds content to the page.
 *
 * Unmapped names fall back to the framework mark rather than throwing, so the
 * keyword list stays data-driven.
 */
const ICONS: Record<string, LucideIcon> = {
  Playwright: Drama,
  TypeScript: Braces,
  Selenium: FlaskConical,
  "API Automation": Webhook,
  "Framework Architecture": Boxes,
  "CI/CD": InfinityIcon,
};

export function techIcon(name: string): LucideIcon {
  return ICONS[name] ?? Boxes;
}

export function TechIcon({ name, size = 14, className = "" }: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Icon = techIcon(name);
  return <Icon size={size} strokeWidth={1.9} className={className} aria-hidden />;
}

/**
 * Single source of truth for all career information.
 * Facts here come from the resume — do not embellish.
 */

export const profile = {
  name: "Preethi",
  /** Surname — rendered as the gradient half of the hero name. */
  lastName: "Viswanathan",
  role: "Software Automation Test Lead",
  positioning: "Building scalable automation frameworks for reliable software delivery.",
  years: "5+ Years Enterprise Experience",
  location: "Chennai, India",
  email: "preethitextbox@gmail.com",
  linkedin: "https://www.linkedin.com/in/preethi-viswanathan-49aa95269/",
  github: "https://github.com/Preethi-Viswanathan",
  resumeUrl: "/resume/Preethi_Resume.pdf",
  about:
    "Senior automation engineer focused on building scalable UI and API automation frameworks, improving test reliability and helping teams deliver software with confidence. I work primarily in Playwright and TypeScript, with a background in Selenium and Java, and I care most about frameworks that stay maintainable as teams grow.",
};

/** The six keywords a recruiter must notice immediately. */
export const primaryKeywords = [
  "Playwright",
  "TypeScript",
  "Selenium",
  "API Automation",
  "Framework Architecture",
  "CI/CD",
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "About", href: "#about" },
];

/* ── Experience ─────────────────────────────────────────── */

export type Role = {
  /** Anchor id, linked from the career flow. */
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  lines: string[];
  tech: string[];
};

export const experience: Role[] = [
  {
    id: "role-payoda",
    company: "Payoda Technologies",
    role: "Software Automation Test Lead",
    period: "Feb 2024 — Present",
    current: true,
    lines: [
      "Architected the enterprise Playwright (TypeScript) UI + API automation framework and own test strategy across Agile teams.",
      "Lead and mentor a cross-functional QA automation team.",
    ],
    tech: ["Playwright", "TypeScript", "API Automation", "Azure DevOps", "GitHub Actions"],
  },
  {
    id: "role-wipro",
    company: "Wipro",
    role: "Senior Automation Test Engineer / Test Lead",
    period: "Apr 2022 — Feb 2024",
    lines: [
      "Built Selenium/Java UI frameworks on the Page Object Model and scaled RestAssured API suites.",
      "Integrated regression into Jenkins CI/CD and drove BDD adoption with Cucumber and TestNG.",
    ],
    tech: ["Selenium", "Java", "RestAssured", "Cucumber BDD", "TestNG", "Jenkins"],
  },
];


/* ── Career flow ────────────────────────────────────────
   A scannable overview for recruiters. Every entry below is taken from the
   résumé — education and the specialisation period are marked as non-employment
   so the flow never implies a job that did not exist. */

export type CareerStep = {
  year: string;
  title: string;
  place: string;
  kind: "education" | "growth" | "role";
  /** Anchor of the matching detailed entry, when one exists. */
  target?: string;
  current?: boolean;
};

export const career: CareerStep[] = [
  { year: "2016", title: "B.Sc.", place: "Madras University", kind: "education" },
  {
    year: "2017–22",
    title: "Test Automation Specialisation",
    place: "Selenium · Java · API · Mentoring",
    kind: "growth",
  },
  {
    year: "2022",
    title: "Senior Automation Test Engineer",
    place: "Wipro",
    kind: "role",
    target: "role-wipro",
  },
  {
    year: "2024",
    title: "Automation Test Lead",
    place: "Payoda Technologies",
    kind: "role",
    target: "role-payoda",
    current: true,
  },
];

/** Accents beside the portrait — a subset of the hero keywords, not a new list. */
export const photoLabels = ["Playwright", "TypeScript", "API Automation", "CI/CD"];

/* ── Selected work ──────────────────────────────────────── */

export type Work = {
  title: string;
  text: string;
  metric?: string;
  tech: string[];
};

export const selectedWork: Work[] = [
  {
    title: "Enterprise Playwright Framework",
    text: "Scalable UI + API automation framework designed for maintainable enterprise testing.",
    metric: "~40% regression time reduction",
    tech: ["Playwright", "TypeScript", "API", "CI/CD"],
  },
  {
    title: "Hybrid UI + API Automation",
    text: "API service layers validate contracts and seed state beneath the UI, keeping end-to-end tests fast and stable.",
    metric: "50%+ automation coverage increase",
    tech: ["Playwright API", "REST", "Schema Validation"],
  },
  {
    title: "CI/CD Quality Gates",
    text: "Cross-browser suites running as merge gates on every build and pull request.",
    tech: ["Azure DevOps", "GitHub Actions", "Chromium · Firefox · WebKit"],
  },
];

/* ── Expertise ──────────────────────────────────────────── */

export const expertise = [
  { title: "Automation", items: ["Playwright", "Selenium", "Framework Architecture"] },
  { title: "API", items: ["REST Validation", "RestAssured", "Schema & Auth Testing"] },
  { title: "Languages", items: ["TypeScript", "Java", "Python", "C#"] },
  { title: "Delivery", items: ["CI/CD", "Azure DevOps", "Jenkins", "GitHub Actions"] },
];

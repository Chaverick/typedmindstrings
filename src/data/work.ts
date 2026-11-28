export interface WorkChapter {
  id: string;
  period: string;
  role: string;
  org: string;
  location: string;
  status: string;
  summary: string;
  focusAreas: string[];
  reflectionPrompt?: string;
}

export const WORK_CHAPTERS: WorkChapter[] = [
  {
    id: "youtube-ts",
    period: "Current",
    role: "Product Manager — Trust & Safety",
    org: "YouTube",
    location: "San Francisco, CA",
    status: "ACTIVE_PROCESS",
    summary:
      "Working on making the internet safer by fighting spam (and its friends) within YouTube Communities — spanning Comments, LiveChat, Posts, and Fan Communities.",
    focusAreas: [
      "YouTube Comments & LiveChat integrity",
      "Posts & Fan Communities safety",
      "Adversarial thinking & spam defense at internet scale",
      "Balancing creator expression with community health",
    ],
    reflectionPrompt:
      "Draft essay in progress: How Trust & Safety at YouTube feels different from core Google.",
  },
  {
    id: "google-pm",
    period: "Prior Chapter",
    role: "Product Manager",
    org: "Google",
    location: "Bay Area / Global",
    status: "ARCHIVED_OK",
    summary:
      "Multi-year journey growing as a Product Manager across Google and YouTube — navigating ambiguity, cross-functional teams, and how my own mental model of product leadership evolved over time.",
    focusAreas: [
      "Zero-to-one ambiguity & complex problem framing",
      "Working across engineering, policy, UX, and operations",
      "Editable slot: add specific public milestones in src/data/work.ts",
    ],
    reflectionPrompt:
      "Draft essay in progress: 3+ Years as a PM — how my idea of myself changed over time.",
  },
  {
    id: "google-ops-early",
    period: "Foundations",
    role: "Operations Analyst & Startup Tinkering",
    org: "Google · Early Startups",
    location: "Hyderabad & Manipal, India",
    status: "FOUNDATION.SYS",
    summary:
      "Started out with an engineering degree from Manipal Institute of Technology, co-founded and worked with early-stage startups, and joined Google in Hyderabad as an Operations Analyst focused on scaling operational efficiency.",
    focusAreas: [
      "Engineering foundation (Manipal Institute of Technology)",
      "Operations efficiency & systems thinking at Google Hyderabad",
      "Early startup curiosity across economics, tech, data & strategy",
    ],
  },
];

export const PM_PRINCIPLES = [
  {
    code: "01",
    title: "Think like an adversary, build for humans",
    detail:
      "Trust & Safety teaches you fast that every system has edge cases. Great products protect healthy communities without punishing real people.",
  },
  {
    code: "02",
    title: "Learn by shipping",
    detail:
      "Slides are cheap; working prototypes force clarity. Whether it's a PM spec or a weekend AI script, putting something real in front of people beats theorizing.",
  },
  {
    code: "03",
    title: "Stay dangerously curious",
    detail:
      "The best product instincts come from crossing boundaries — reading code, throwing clay on a wheel, breaking AI tools, and asking dumb questions early.",
  },
];

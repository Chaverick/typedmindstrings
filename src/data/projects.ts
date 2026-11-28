export interface ProjectItem {
  id: string;
  fileName: string;
  title: string;
  category: "AI & Tools" | "Web OS" | "Browser Ext" | "Concept";
  year: string;
  stack: string[];
  summary: string;
  whyBuilt: string;
  repoUrl?: string;
  status: "LIVE" | "PROTOTYPE" | "EXPERIMENT" | "ARCHIVE";
}

export interface AiExperiment {
  id: string;
  code: string;
  title: string;
  status: "RUNNING" | "R&D" | "SHIPPED";
  summary: string;
  details: string;
  repoUrl?: string;
  tags: string[];
}

export interface WorkshopEntry {
  id: string;
  title: string;
  medium: string;
  status: string;
  story: string;
  note: string;
}

export interface RecycleBinItem {
  id: string;
  fileName: string;
  deletedDate: string;
  size: string;
  whatItWas: string;
  lessonLearned: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "still-rhythm",
    fileName: "STILL_RHYTHM.EXE",
    title: "Still Rhythm",
    category: "AI & Tools",
    year: "2026",
    stack: ["JavaScript", "On-Device ML", "Computer Vision"],
    summary:
      "A calm, 100% on-device companion for eyebrow awareness, restlessness resets, sit/stand balance, neck & shoulder comfort, silent face-touch tracking, and plain-English next-day pattern summaries.",
    whyBuilt:
      "Built out of personal curiosity around posture, physical awareness, and gentle software that runs completely locally with zero cloud creepiness.",
    repoUrl: "https://github.com/Chaverick/Still-Rhythm",
    status: "PROTOTYPE",
  },
  {
    id: "sub-vocalization",
    fileName: "SUBVOCAL_LAB.DAT",
    title: "Sub-vocalization",
    category: "AI & Tools",
    year: "2026",
    stack: ["AI Research", "Camera Vision", "Speech Modeling"],
    summary:
      "An exploration into silent human-computer input: can a model recognize your voice patterns without speaking out loud — via subvocalization cues or camera-based lip reading?",
    whyBuilt:
      "Talking aloud to AI assistants in public feels awkward. Exploring quieter, more natural ways to talk to machines.",
    repoUrl: "https://github.com/Chaverick/Sub-vocalization",
    status: "EXPERIMENT",
  },
  {
    id: "typedmindstrings-os",
    fileName: "MINDSTRINGS98.SYS",
    title: "typedmindstrings OS 98",
    category: "Web OS",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    summary:
      "This very personal website — turning a static portfolio into a warm-beige Windows 98 × Y2K personal computer archive.",
    whyBuilt:
      "Personal sites shouldn't feel like sterile resumes. Opening this URL should feel like pulling up a chair at my actual desk.",
    repoUrl: "https://github.com/Chaverick/typedmindstrings",
    status: "LIVE",
  },
  {
    id: "decibel-meter",
    fileName: "DECIBEL_GPT.JS",
    title: "Decibel Meter (Early ChatGPT Build)",
    category: "AI & Tools",
    year: "2023",
    stack: ["JavaScript", "Web Audio API", "Early AI Pair-Coding"],
    summary:
      "One of my earliest vibe-coding experiments from Jan 2023 — building a browser-based sound/decibel meter with early ChatGPT.",
    whyBuilt:
      "Testing how far conversational AI could go in helping a PM ship working browser utilities from scratch.",
    repoUrl: "https://github.com/Chaverick/Decibel_meter_ChatGPT",
    status: "ARCHIVE",
  },
  {
    id: "us-covid-ext",
    fileName: "COVID_EXT.CRX",
    title: "US COVID Data Extension",
    category: "Browser Ext",
    year: "2023",
    stack: ["HTML", "JavaScript", "Browser Extension"],
    summary:
      "Lightweight browser extension surfacing up-to-date US COVID case numbers in one click.",
    whyBuilt:
      "Quick hands-on weekend build to understand Chrome extension architecture end-to-end.",
    repoUrl: "https://github.com/Chaverick/US_Covid_data",
    status: "ARCHIVE",
  },
];

export const AI_EXPERIMENTS: AiExperiment[] = [
  {
    id: "exp-still",
    code: "LAB-01",
    title: "On-Device Calm Awareness (Still Rhythm)",
    status: "RUNNING",
    summary:
      "Zero-cloud browser-side perception for posture, restlessness resets, eyebrow tension, and plain-English daily summaries.",
    details:
      "Testing how ambient AI can feel calming and respectful rather than naggy — everything stays strictly on your own device.",
    repoUrl: "https://github.com/Chaverick/Still-Rhythm",
    tags: ["On-Device", "Local AI", "Calm Tech"],
  },
  {
    id: "exp-subvocal",
    code: "LAB-02",
    title: "Silent Voice & Lip-Reading Interface",
    status: "R&D",
    summary:
      "Investigating silent speech interfaces via camera lip-reading and subvocalization signals.",
    details:
      "Early research sandbox exploring how non-loud verbal patterns could become an everyday input layer for personal AI.",
    repoUrl: "https://github.com/Chaverick/Sub-vocalization",
    tags: ["Multimodal", "Silent Input", "Prototype"],
  },
  {
    id: "exp-vibecoding",
    code: "LAB-03",
    title: "PM Vibe-Coding Workflows",
    status: "SHIPPED",
    summary:
      "Going straight from rough sketch to interactive prototype with coding agents — including shipping this entire Win98 OS.",
    details:
      "Using AI agents not just to summarize docs, but to build real tactile software, test crazy UX ideas, and iterate in hours instead of quarters.",
    repoUrl: "https://github.com/Chaverick/typedmindstrings",
    tags: ["Vibe Coding", "Agents", "Rapid Prototyping"],
  },
];

export const WORKSHOP_ENTRIES: WorkshopEntry[] = [
  {
    id: "pottery",
    title: "Wheel-Throwing & Stoneware",
    medium: "Clay · San Francisco Studio",
    status: "TACTILE_FAVORITE",
    story:
      "There's something grounding about stepping away from screens, centering three pounds of wet clay on a spinning wheel, messing it up twice, starting over, and walking away with an imperfect bowl you actually made.",
    note: "Swap in your own photos anytime in public/images/workshop-craft.jpg",
  },
  {
    id: "fitness-comeback",
    title: "The Back-Injury Fitness Comeback",
    medium: "Strength · Mobility · Patience",
    status: "IN_PROGRESS",
    story:
      "Rebuilding strength and consistency after a back injury has been its own long-horizon product problem: respecting constraints, tracking tiny gains, and refusing to rush the fundamentals.",
    note: "Editable log in src/data/projects.ts",
  },
  {
    id: "physical-tinkering",
    title: "Bench Builds & Hands-On Experiments",
    medium: "Hardware · Everyday Objects",
    status: "OPEN_BENCH",
    story:
      "Placeholder shelf for upcoming physical builds, desk setups, sketches, and weekend tinkering projects that don't live inside a browser window.",
    note: "Add new workshop entries anytime in src/data/projects.ts",
  },
];

export const RECYCLE_BIN_ITEMS: RecycleBinItem[] = [
  {
    id: "wp-template",
    fileName: "Old_WordPress_Template_v1.zip",
    deletedDate: "Nov 2026",
    size: "48.2 MB",
    whatItWas:
      "A standard WordPress portfolio full of 'TBD', 'TBE', 'TBF', Latin placeholder text, and a lonely 'Hello world!' post.",
    lessonLearned:
      "If a website feels like homework to update, you'll never touch it. Build something weird enough that you actually want to open it.",
  },
  {
    id: "perfectionism",
    fileName: "Wait_Until_Its_Perfect.doc",
    deletedDate: "Dec 2024",
    size: "999 KB",
    whatItWas:
      "Every draft essay and half-built project sitting in private folders waiting to feel 'ready'.",
    lessonLearned:
      "It will probably never feel ready. Put the messy version online anyway. Ship, Ship, Ship!",
  },
  {
    id: "overengineered-todo",
    fileName: "Yet_Another_Productivity_System.xls",
    deletedDate: "2025",
    size: "142 KB",
    whatItWas:
      "Color-coded habit systems that spent more energy tracking work than doing it.",
    lessonLearned:
      "Simple tools you return to daily beat elaborate systems you abandon by Thursday.",
  },
  {
    id: "tbd-draft",
    fileName: "Sed_Perspiciatis_Unde_Omnis.txt",
    deletedDate: "Nov 2026",
    size: "2 KB",
    whatItWas:
      "Classic Lorem Ipsum that somehow survived live on typedmindstrings.com for over a year.",
    lessonLearned:
      "Even embarrassing placeholders are proof you started. Now cleanly recycled.",
  },
];

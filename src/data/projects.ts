export interface ProjectItem {
  id: string;
  fileName: string;
  title: string;
  category: "AI & Vision" | "Web & Tools" | "Archive";
  year: string;
  stack: string[];
  summary: string;
  highlights: string[];
  whyBuilt: string;
  liveUrl?: string;
  repoUrl?: string;
  status: "LIVE" | "PROTOTYPE" | "EXPERIMENT" | "ARCHIVE";
}

export interface AiExperiment {
  id: string;
  code: string;
  title: string;
  status: "LIVE" | "R&D" | "SHIPPED";
  summary: string;
  details: string;
  liveUrl?: string;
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
    id: "corridor-flights",
    fileName: "CORRIDOR_FLIGHTS.EXE",
    title: "Corridor — Calm Live Flight Search",
    category: "Web & Tools",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "SerpApi", "GitHub Pages"],
    summary:
      "A calm, mobile-friendly country-to-city live flight search app backed by a free Cloudflare Worker querying Google Flights live on demand — with multi-origin fan-out, flexible date offsets, and zero-call client filtering.",
    highlights: [
      "1-tap country-to-city live Google Flights search fanning out up to 7×7 airports per call",
      "Midnight wrap-around departure windows (e.g. 23:00–04:00) & saved travel presets (India ↔ NYC)",
      "On-demand round-trip return legs, transit-visa hub exclusions (LHR, CDG, FRA, AMS, YYZ), and 45-min Cloudflare edge cache",
      "Direct verification links to Google Flights & Skyscanner with warm paper / editorial dark mode",
    ],
    whyBuilt:
      "Searching international corridors across multiple cities, flexible dates, and visa-free layovers shouldn't take 14 noisy browser tabs.",
    liveUrl: "https://chaverick.github.io/corridor-flights/",
    repoUrl: "https://github.com/Chaverick/corridor-flights",
    status: "LIVE",
  },
  {
    id: "still-rhythm",
    fileName: "STILL_RHYTHM.EXE",
    title: "Still Rhythm",
    category: "AI & Vision",
    year: "2026",
    stack: ["React", "TypeScript", "Vite", "MediaPipe Vision", "Web Audio"],
    summary:
      "A calm, 100% on-device workday companion running bundled MediaPipe Face, Hand & Pose models completely locally in your browser — with zero cloud calls.",
    highlights: [
      "Gentle eyebrow awareness (warm peripheral glow + singing-bowl chime) & 60s guided cyclic-sighing restlessness resets",
      "Quiet sitting & standing balance bar with zero nagging popups + Meeting / Bed pause mode",
      "Silent neck/shoulder comfort & face-touch logging with Picture-in-Picture floating mini-window",
      "Plain-English next-day pattern summary & interactive hourly timeline",
    ],
    whyBuilt:
      "Built out of personal curiosity around posture, cervical comfort, and gentle ambient software that respects privacy by keeping every frame strictly on-device.",
    liveUrl: "https://chaverick.github.io/Still-Rhythm/",
    repoUrl: "https://github.com/Chaverick/Still-Rhythm",
    status: "LIVE",
  },
  {
    id: "still-pwa",
    fileName: "STILL_PWA.APP",
    title: "Still — On-Device Awareness PWA",
    category: "AI & Vision",
    year: "2026",
    stack: ["PWA", "TypeScript", "Vite", "MediaPipe Vision", "Service Worker"],
    summary:
      "An offline-ready, 100% on-device eyebrow-plucking awareness & Habit Reversal Training (HRT) PWA engineered for iPadOS Safari, iPadOS Chrome, and desktop browsers.",
    highlights: [
      "Battery-friendly 4 FPS local FaceLandmarker + HandLandmarker loop with 1.5s face occlusion cache",
      "Engineered for iPadOS Safari quirks (instant gesture audio unlock, GPU→CPU fallback, Screen Wake Lock)",
      "Stage 1 warm screen-edge glow + singing-bowl chime, Stage 2 60s HRT pause sheet with Grace recovery",
      "Privacy-first Silhouette preview mode & full offline Service Worker model caching",
    ],
    whyBuilt:
      "Wanted a calm, compassionate, zero-cloud Habit Reversal Training companion that actually works reliably on an iPad sitting beside a desk.",
    liveUrl: "https://chaverick.github.io/Still/",
    repoUrl: "https://github.com/Chaverick/Still",
    status: "LIVE",
  },
  {
    id: "typedmindstrings-os",
    fileName: "MINDSTRINGS98.SYS",
    title: "typedmindstrings OS 98",
    category: "Web & Tools",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Web Audio"],
    summary:
      "This very personal website — turning a static portfolio into a warm-beige Windows 98 × Y2K personal computer archive.",
    highlights: [
      "Interactive multi-window desktop OS with Start Menu, Taskbar, MS-DOS Prompt & custom wallpaper tester",
      "Zero-dependency Web Audio API retro sound synthesizer & canvas starfield screensaver",
      "Automated static export deployment to GitHub Pages on typedmindstrings.com",
    ],
    whyBuilt:
      "Personal sites shouldn't feel like sterile resumes. Opening this URL should feel like pulling up a chair at my actual desk.",
    liveUrl: "https://typedmindstrings.com/",
    repoUrl: "https://github.com/Chaverick/typedmindstrings",
    status: "LIVE",
  },
  {
    id: "sub-vocalization",
    fileName: "SUBVOCAL_LAB.DAT",
    title: "Sub-vocalization",
    category: "AI & Vision",
    year: "2026",
    stack: ["AI Research", "Camera Vision", "Speech Modeling"],
    summary:
      "An exploration into silent human-computer input: can a model recognize your voice patterns without speaking out loud — via subvocalization cues or camera-based lip reading?",
    highlights: [
      "Research sandbox investigating non-loud verbal input patterns for everyday personal AI",
      "Exploring camera lip-reading & silent articulation approaches",
    ],
    whyBuilt:
      "Talking aloud to AI assistants in public feels awkward. Exploring quieter, more natural ways to talk to machines.",
    repoUrl: "https://github.com/Chaverick/Sub-vocalization",
    status: "EXPERIMENT",
  },
  {
    id: "decibel-meter",
    fileName: "DECIBEL_GPT.JS",
    title: "Decibel Meter (Early ChatGPT Build)",
    category: "Archive",
    year: "2023",
    stack: ["JavaScript", "Web Audio API", "Early AI Pair-Coding"],
    summary:
      "One of my earliest vibe-coding experiments from Jan 2023 — building a browser-based sound/decibel meter with early ChatGPT.",
    highlights: [
      "Browser microphone volume & decibel visualization built in pure JavaScript",
      "Early milestone testing conversational AI coding workflows from scratch",
    ],
    whyBuilt:
      "Testing how far conversational AI could go in helping a PM ship working browser utilities from scratch.",
    repoUrl: "https://github.com/Chaverick/Decibel_meter_ChatGPT",
    status: "ARCHIVE",
  },
  {
    id: "us-covid-ext",
    fileName: "COVID_EXT.CRX",
    title: "US COVID Data Extension",
    category: "Archive",
    year: "2023",
    stack: ["HTML", "JavaScript", "Browser Extension"],
    summary:
      "Lightweight browser extension surfacing up-to-date US COVID case numbers in one click.",
    highlights: [
      "Minimal single-popup Chrome extension pulling live public case statistics",
    ],
    whyBuilt:
      "Quick hands-on weekend build to understand Chrome extension architecture end-to-end.",
    repoUrl: "https://github.com/Chaverick/US_Covid_data",
    status: "ARCHIVE",
  },
];

export const AI_EXPERIMENTS: AiExperiment[] = [
  {
    id: "exp-still-rhythm",
    code: "LAB-01",
    title: "Still Rhythm (On-Device Vision Companion)",
    status: "LIVE",
    summary:
      "100% local MediaPipe Face, Hand & Pose companion for eyebrow awareness, cyclic-sighing resets, sit/stand balance, and next-day plain-English summaries.",
    details:
      "Everything runs locally in WASM with zero cloud calls — exploring how ambient AI can feel calm and respectful instead of naggy.",
    liveUrl: "https://chaverick.github.io/Still-Rhythm/",
    repoUrl: "https://github.com/Chaverick/Still-Rhythm",
    tags: ["On-Device ML", "MediaPipe", "Calm Tech"],
  },
  {
    id: "exp-corridor",
    code: "LAB-02",
    title: "Corridor (Vibe-Coded Flight Search Engine)",
    status: "LIVE",
    summary:
      "Country-to-city live Google Flights search built end-to-end with Next.js + Cloudflare Workers, multi-origin batching, and 45-min edge caching.",
    details:
      "Proof of how fast a PM can ship a genuinely useful full-stack travel utility — including quota protection, midnight wrap-around windows, and transit-visa filtering.",
    liveUrl: "https://chaverick.github.io/corridor-flights/",
    repoUrl: "https://github.com/Chaverick/corridor-flights",
    tags: ["Next.js", "Cloudflare Workers", "Vibe Coding"],
  },
  {
    id: "exp-still-pwa",
    code: "LAB-03",
    title: "Still PWA (Offline iPadOS Safari Vision)",
    status: "LIVE",
    summary:
      "Offline-capable Habit Reversal Training PWA engineered specifically around iPadOS Safari WebKit constraints at 4 FPS.",
    details:
      "Includes eye-width normalized brow halos, 1.5s face occlusion caching, Web Audio singing-bowl chimes, and Silhouette privacy mode.",
    liveUrl: "https://chaverick.github.io/Still/",
    repoUrl: "https://github.com/Chaverick/Still",
    tags: ["PWA", "iPadOS Safari", "Local Vision"],
  },
  {
    id: "exp-subvocal",
    code: "LAB-04",
    title: "Silent Voice & Lip-Reading Interface",
    status: "R&D",
    summary:
      "Investigating silent speech interfaces via camera lip-reading and subvocalization signals.",
    details:
      "Early research sandbox exploring how non-loud verbal patterns could become an everyday input layer for personal AI.",
    repoUrl: "https://github.com/Chaverick/Sub-vocalization",
    tags: ["Multimodal", "Silent Input", "R&D"],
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

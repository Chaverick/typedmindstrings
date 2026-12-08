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
  archived?: boolean;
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
    title: "Corridor — Calm Flight Search",
    category: "Web & Tools",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "Google Flights"],
    summary:
      "A simpler, calmer way to hunt for international flights when you're flexible on which city you fly out of, which dates you travel, and which layover airports you want to avoid.",
    highlights: [
      "Search flights from an entire country or region to a city in one tap — instead of juggling 10 browser tabs for different airports",
      "Explore flexible dates around your target day and handle late-night / early-morning departures cleanly",
      "Save your go-to travel routes (like India ↔ NYC) and filter out layover hubs that require transit visas",
      "Jump straight into Google Flights or Skyscanner when you spot a fare you want to book",
    ],
    whyBuilt:
      "Comparing international flights across multiple family cities, flexible dates, and transit-visa rules always felt way noisier and more stressful than it needed to be.",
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
    stack: ["On-Device Vision", "React", "TypeScript", "Web Audio"],
    summary:
      "A quiet, completely private desk companion that helps you stay aware of unconscious habits like eyebrow plucking, catch restlessness early, balance sitting and standing, and look after neck and shoulder comfort — without annoying popups.",
    highlights: [
      "Gives a gentle screen-edge glow and soft chime when a hand lingers near your brows, plus a 60-second guided breathing reset when restlessness builds up",
      "Quietly tracks sitting vs. standing balance throughout your workday and automatically pauses during meetings",
      "Observes forward leaning, shoulder tension, and face touches silently in the background to support neck and back comfort",
      "Greets you the next day with a plain-English summary of your patterns — while keeping all camera video 100% private on your own device",
    ],
    whyBuilt:
      "I wanted gentle, supportive software for everyday desk habits and neck/back comfort that feels calming — never naggy — and never sends camera footage to the cloud.",
    liveUrl: "https://chaverick.github.io/Still-Rhythm/",
    repoUrl: "https://github.com/Chaverick/Still-Rhythm",
    status: "LIVE",
  },
  {
    id: "still-pwa",
    fileName: "STILL_PWA.APP",
    title: "Still — Gentle Habit Companion",
    category: "AI & Vision",
    year: "2026",
    stack: ["Offline Web App", "iPadOS & Desktop", "On-Device Vision"],
    summary:
      "A minimal, private companion designed for iPads and desktops to help you gently notice and interrupt eyebrow-plucking urges in real time.",
    highlights: [
      "Uses a warm peripheral glow and soft singing-bowl chime as a calm heads-up, followed by a 60-second guided hand-reset pause if an urge continues",
      "Designed to feel supportive rather than punishing — with compassionate recovery check-ins and easy false-alarm dismissals",
      "Offers a privacy-first silhouette preview so you don't have to stare at a live camera feed of yourself",
      "Works offline and keeps everything 100% local on your device",
    ],
    whyBuilt:
      "Wanted a calm, judgment-free everyday tool for habit awareness that works effortlessly on an iPad sitting beside a desk.",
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
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    summary:
      "This very personal website — built to feel like sitting down at my desk and poking around my computer instead of scrolling a traditional resume.",
    highlights: [
      "Browse my work, side projects, AI experiments, hands-on workshop, and notes through interactive windows",
      "Switch wallpapers (or preview your own photo), open a working retro command prompt, and find a few hidden Easter eggs",
    ],
    whyBuilt:
      "Personal websites are way more fun when they feel alive, a little nostalgic, and genuinely reflect how you think.",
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
    stack: ["Concept", "Silent Speech", "Camera Vision"],
    summary:
      "An early exploration into talking to AI without speaking out loud — investigating whether a model can pick up quiet, silent speech via lip reading or subtle vocal cues.",
    highlights: [
      "Explores how to interact with AI assistants quietly in public places or shared offices without feeling awkward",
      "Early concept testing silent articulation and camera-based lip reading as everyday input",
    ],
    whyBuilt:
      "Speaking out loud to AI assistants around other people still feels unnatural — curious what a quieter interface could look like.",
    repoUrl: "https://github.com/Chaverick/Sub-vocalization",
    status: "EXPERIMENT",
  },
  {
    id: "decibel-meter",
    fileName: "DECIBEL_GPT.JS",
    title: "Browser Sound Meter",
    category: "Archive",
    year: "2023",
    stack: ["JavaScript", "Web Audio"],
    summary:
      "An archived 2023 weekend experiment that measures room noise levels directly in your browser — one of my very first projects built by pair-coding with early ChatGPT.",
    highlights: [
      "Measures live ambient loudness using your device microphone right in a browser tab",
      "Early milestone testing how far AI pair-coding could take a rough idea from scratch",
    ],
    whyBuilt:
      "Curiosity test back in early 2023 to see if I could go from idea to a working browser utility using conversational AI.",
    repoUrl: "https://github.com/Chaverick/Decibel_meter_ChatGPT",
    status: "ARCHIVE",
    archived: true,
  },
  {
    id: "us-covid-ext",
    fileName: "COVID_EXT.CRX",
    title: "US COVID Data Extension",
    category: "Archive",
    year: "2023",
    stack: ["Chrome Extension", "HTML", "JavaScript"],
    summary:
      "An archived 2023 browser extension built to check the latest US COVID case numbers in a single click without opening news dashboards.",
    highlights: [
      "Simple one-click browser popup showing up-to-date public case data",
    ],
    whyBuilt:
      "A quick weekend build to learn how Chrome extensions work end-to-end.",
    repoUrl: "https://github.com/Chaverick/US_Covid_data",
    status: "ARCHIVE",
    archived: true,
  },
];

export const AI_EXPERIMENTS: AiExperiment[] = [
  {
    id: "exp-still-rhythm",
    code: "LAB-01",
    title: "Still Rhythm — Calm Workday Companion",
    status: "LIVE",
    summary:
      "A completely private desk companion for eyebrow awareness, guided breathing resets, sitting/standing balance, and plain-English next-day summaries.",
    details:
      "Explores how personal AI can feel calming and respectful rather than intrusive — keeping every single video frame strictly on your own computer.",
    liveUrl: "https://chaverick.github.io/Still-Rhythm/",
    repoUrl: "https://github.com/Chaverick/Still-Rhythm",
    tags: ["Private & Local", "Habits & Posture", "Calm Tech"],
  },
  {
    id: "exp-corridor",
    code: "LAB-02",
    title: "Corridor — Stress-Free International Flight Search",
    status: "LIVE",
    summary:
      "Search live flights across entire countries, flexible date ranges, and visa-friendly layovers in one calm screen instead of 10 noisy tabs.",
    details:
      "Built end-to-end to solve a real personal headache — planning international trips across multiple departure cities and date offsets cleanly.",
    liveUrl: "https://chaverick.github.io/corridor-flights/",
    repoUrl: "https://github.com/Chaverick/corridor-flights",
    tags: ["Travel Tool", "Live Flights", "Built End-to-End"],
  },
  {
    id: "exp-still-pwa",
    code: "LAB-03",
    title: "Still — Gentle Habit Awareness for iPad",
    status: "LIVE",
    summary:
      "An offline, judgment-free iPad and desktop companion that gently helps interrupt eyebrow-plucking urges with soft cues and 60-second resets.",
    details:
      "Focuses on compassionate habit design, privacy-first silhouette preview, and reliable offline use right beside your desk.",
    liveUrl: "https://chaverick.github.io/Still/",
    repoUrl: "https://github.com/Chaverick/Still",
    tags: ["iPad Ready", "Habit Support", "100% Private"],
  },
  {
    id: "exp-subvocal",
    code: "LAB-04",
    title: "Silent Voice & Lip-Reading Interface",
    status: "R&D",
    summary:
      "Exploring how to talk to AI assistants quietly without speaking out loud — using camera lip-reading or subtle silent speech cues.",
    details:
      "Early research sandbox exploring quieter, more natural ways to interact with personal AI in shared spaces.",
    repoUrl: "https://github.com/Chaverick/Sub-vocalization",
    tags: ["Silent Input", "Voice UX", "Early Idea"],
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

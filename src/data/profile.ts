export interface SocialProfile {
  id: "linkedin" | "twitter" | "threads" | "instagram" | "github" | "calendar";
  name: string;
  handle: string;
  url: string;
  shortLabel: string;
  tagline: string;
  vibe: string;
  accent: string;
  highlights: string[];
  desktopShortcut?: boolean;
  needsHandleCheck?: boolean;
}

export interface WallpaperOption {
  id: string;
  name: string;
  subtitle: string;
  type: "image" | "pattern";
  value: string;
}

export const PROFILE = {
  name: "Armaan Shahanshah",
  osName: "TYPEDMINDSTRINGS OS 98",
  osBuild: "Second Edition · Build 1998.SF",
  role: "Senior Product Manager @ YouTube (Trust & Safety)",
  location: "San Francisco, CA",
  motto: "Faster is better, safer is best.",
  shipMotto: "Ship, Ship, Ship!",
  bookingUrl: "https://calendar.app.google/zf2Q5gaTtGgzqzCF6",
  playlistTitle: "Mindstrings Entwined",
  playlistUrl: "https://music.youtube.com/browse/UCYTWigNXpSdXOosGcdyr-9g",
  startMenuBlurb:
    "Senior PM in YouTube Trust & Safety with 10+ years building 0→1 safety, security, and human-in-the-loop systems at billion-user scale. Tinkering with AI tools and making things with my hands after hours.",
  introParagraphs: [
    "Hey — welcome to my computer. I'm Armaan, a Senior Product Manager at YouTube based in San Francisco. I currently lead safety and product quality for YouTube Shopping — building systems that keep experiences trustworthy for viewers, creators, and merchants.",
    "Over the past 10+ years across YouTube, Google, and early startups, my work has centered on one theme: building 0→1 safety, anti-abuse, and human-in-the-loop systems that start fast, scale responsibly, and protect people at internet scale. Outside of work, I love learning by shipping — building calm personal AI tools, throwing clay on a pottery wheel, and working my way back to peak fitness after a back injury.",
    "Fair warning: if you stumble in here while something looks half-built or slightly weird, that's intentional. This site will probably never be 'finished' — Ship, Ship, Ship!",
  ],
  snapshotHighlights: [
    { label: "Current Role", value: "Sr. PM, YouTube Trust & Safety (Shopping Product Quality)" },
    { label: "Track Record", value: "10+ years building 0→1 safety & security platforms (1B+ users)" },
    { label: "Recognition", value: "2× Google SVP Awards · 4× VP Awards" },
    { label: "Before Google", value: "Co-founder at RentOurWay (Acquired) · 1st employee at PropheSee" },
    { label: "Personal Mission", value: "Faster is better, safer is best." },
  ],
  systemSpecs: [
    { label: "User", value: "Armaan Shahanshah" },
    { label: "Location", value: "San Francisco, CA (PST)" },
    { label: "Day Job", value: "Senior PM · YouTube Trust & Safety (Shopping Product Quality)" },
    { label: "Specialties", value: "0→1 Safety Platforms, Human-in-the-Loop → Automation, Anti-Abuse" },
    { label: "Education", value: "B.Tech EEE, Manipal Institute of Technology · Maven (LLM Apps)" },
    { label: "Languages", value: "English (Native), Hindi (Native), Urdu (Basic)" },
    { label: "Operating Motto", value: "Faster is better, safer is best. Ship, Ship, Ship!" },
  ],
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "/in/armaanshahanshah",
    url: "https://www.linkedin.com/in/armaanshahanshah/",
    shortLabel: "LinkedIn",
    tagline: "Product leadership across YouTube Trust & Safety, Google Security, and startups.",
    vibe: "The full professional timeline — 10+ years building safety, anti-abuse, and human-in-the-loop systems.",
    accent: "#0A66C2",
    highlights: [
      "Senior Product Manager at YouTube — Shopping Product Quality (Trust & Safety)",
      "Previously YouTube Community Abuse, Google Protections Platform, and Gmail Account Security",
      "Connect or DM here for product chats, AI safety & HITL ideas, or collaborations",
    ],
    desktopShortcut: true,
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    handle: "@MindString",
    url: "https://x.com/MindString",
    shortLabel: "X / Twitter",
    tagline: "Unfiltered thoughts, AI rabbit holes, and internet observations.",
    vibe: "Fast, curious, half-baked sparks before they graduate into full essays.",
    accent: "#111111",
    highlights: [
      "AI tools, tech culture, and product teardowns",
      "Late-night typed mindstrings & builder experiments",
      "Best place to see what I'm rabbit-holing on this week",
    ],
    desktopShortcut: true,
  },
  {
    id: "threads",
    name: "Threads",
    handle: "@armaanshahanshah",
    url: "https://www.threads.net/@armaanshahanshah",
    shortLabel: "Threads",
    tagline: "Casual updates, SF life, and conversational riffs.",
    vibe: "Lower-stakes, friendlier corner of the internet for day-to-day musings.",
    accent: "#2A2520",
    highlights: [
      "San Francisco life, learning logs, and random observations",
      "Behind-the-scenes on side projects and personal experiments",
      "Come say hi!",
    ],
    desktopShortcut: true,
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@armaanshahanshah",
    url: "https://www.instagram.com/armaanshahanshah/",
    shortLabel: "Instagram",
    tagline: "Visual journal — SF snapshots, craft experiments & life offline.",
    vibe: "Photos, pottery attempts, walks around San Francisco, and glimpses away from the keyboard.",
    accent: "#C13584",
    highlights: [
      "Snapshots from San Francisco & travels",
      "Hands-on craft, food, and everyday moments",
      "Note: Edit handle in src/data/profile.ts if your IG handle differs",
    ],
    desktopShortcut: true,
    needsHandleCheck: true,
  },
  {
    id: "github",
    name: "GitHub",
    handle: "@Chaverick",
    url: "https://github.com/Chaverick",
    shortLabel: "GitHub",
    tagline: "Public code, AI lab prototypes, and personal tools.",
    vibe: "Where ideas stop being slides and start working.",
    accent: "#24292E",
    highlights: [
      "Corridor — calm international flight search across multiple cities, dates & visa-free layovers",
      "Still & Still Rhythm — private, calm desk companions for habit awareness, posture & focus",
      "typedmindstrings — this interactive Windows 98 personal website",
    ],
  },
  {
    id: "calendar",
    name: "Book Time",
    handle: "Google Calendar",
    url: "https://calendar.app.google/zf2Q5gaTtGgzqzCF6",
    shortLabel: "Book Time",
    tagline: "Grab 30 minutes to chat product, AI, Trust & Safety, or random ideas.",
    vibe: "Always happy to meet curious builders, PMs, and fellow tinkerers.",
    accent: "#1442B8",
    highlights: [
      "Direct scheduling via Google Calendar Appointment Page",
      "Great for product chats, safety/HITL systems, AI tinkering, or SF coffee",
      "No awkward back-and-forth emails required",
    ],
  },
];

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: "sf-y2k",
    name: "SF Golden Hour (Y2K)",
    subtitle: "Custom San Francisco bay + warm parchment horizon grid",
    type: "image",
    value: "/images/sf-y2k-wallpaper.jpg",
  },
  {
    id: "warm-archive",
    name: "Archive Putty Linen",
    subtitle: "Minimalist warm beige speckled desk canvas",
    type: "pattern",
    value: "warm-archive",
  },
  {
    id: "classic-teal",
    name: "Windows 98 Nostalgia",
    subtitle: "Warm dusty teal-slate throwback with subtle dither",
    type: "pattern",
    value: "classic-teal",
  },
  {
    id: "cobalt-dusk",
    name: "Electric Cobalt Dusk",
    subtitle: "Retro-futuristic warm sunset meets Y2K cobalt blue",
    type: "pattern",
    value: "cobalt-dusk",
  },
];

export const SYSTEM_NOTIFICATIONS = [
  {
    title: "TIP OF THE DAY",
    body: "Click any app on the left rail — or open MS-DOS Prompt and type 'help' for hidden commands.",
  },
  {
    title: "SAFETY_SYSTEMS.SYS",
    body: "Personal mission: Faster is better, safer is best.",
  },
  {
    title: "SHIP_SHIP_SHIP.EXE",
    body: "Right-click anywhere on the wallpaper to switch themes or launch the screensaver!",
  },
];

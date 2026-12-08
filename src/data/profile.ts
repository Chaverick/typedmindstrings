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
  role: "Product Manager @ YouTube (Trust & Safety)",
  location: "San Francisco, CA",
  motto: "Ship, Ship, Ship!",
  bookingUrl: "https://calendar.app.google/zf2Q5gaTtGgzqzCF6",
  playlistTitle: "Mindstrings Entwined",
  playlistUrl: "https://music.youtube.com/browse/UCYTWigNXpSdXOosGcdyr-9g",
  startMenuBlurb:
    "Product thinker fighting spam (and its friends) in YouTube Communities by day; tinkering with AI, vibe-coding weird tools, and building things with my hands by night.",
  introParagraphs: [
    "Hey — welcome to my computer. I'm Armaan, a Product Manager at YouTube based in San Francisco, working on Trust & Safety across YouTube Communities (Comments, LiveChat, Posts, and Fan Communities).",
    "Outside of keeping corners of the internet a little safer, I'm obsessed with learning new things by building them — lately that means AI prototypes, on-device vibe coding, getting my hands dirty with physical crafts, and rebuilding my fitness after a back injury (TMI? Well, that's me).",
    "Fair warning: if you stumble in here while something looks half-built or slightly weird, that's on purpose. This site will probably never be 'finished' — Ship, Ship, Ship!",
  ],
  systemSpecs: [
    { label: "User", value: "Armaan Shahanshah" },
    { label: "Location", value: "San Francisco, CA (PST)" },
    { label: "Day Job", value: "Product Manager · YouTube Trust & Safety" },
    { label: "Focus Areas", value: "Communities Safety, AI Prototyping, Craft" },
    { label: "Current Quest", value: "Vibe-coding local AI tools & back-injury fitness comeback" },
    { label: "Operating Motto", value: "Learn by doing. Ship, Ship, Ship!" },
  ],
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "/in/armaanshahanshah",
    url: "https://www.linkedin.com/in/armaanshahanshah/",
    shortLabel: "LinkedIn",
    tagline: "Product Management, Trust & Safety, and career reflections.",
    vibe: "The (mostly) buttoned-up professional timeline — Google, YouTube, PM lessons, and industry notes.",
    accent: "#0A66C2",
    highlights: [
      "Product Manager at YouTube — Trust & Safety for YouTube Communities",
      "Previously across Product & Operations roles at Google",
      "Connect or DM here for product chats, T&S ideas, or collaborations",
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
    tagline: "Public code, AI lab prototypes, and vibe-coded experiments.",
    vibe: "Where ideas stop being slides and start compiling.",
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
      "Great for product chats, AI tinkering, or SF coffee intros",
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
    body: "Double-click any desktop icon — or open MS-DOS Prompt and type 'help' for hidden commands.",
  },
  {
    title: "SPAM_SHIELD.SYS",
    body: "YouTube Communities status: Actively fighting spam (and its friends). 0 pop-ups allowed on Armaan's desktop.",
  },
  {
    title: "SHIP_SHIP_SHIP.EXE",
    body: "This desktop is a living archive. Right-click anywhere on the wallpaper to switch themes or launch the screensaver!",
  },
];

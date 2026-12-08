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
    id: "youtube-shopping",
    period: "Jun 2025 – Present",
    role: "Senior Product Manager — Trust & Safety (Shopping Product Quality)",
    org: "YouTube",
    location: "San Francisco, CA",
    status: "CURRENT_ROLE",
    summary:
      "Owning safety and product quality across YouTube Shopping's three-sided marketplace — keeping shopping experiences trustworthy for viewers, creators, and merchants.",
    focusAreas: [
      "Built YouTube Shopping's 0→1 safety and product-quality platform from the ground up",
      "Scaled human-in-the-loop review operations and partnered with ML teams to turn high-quality human signals into automated detection",
      "Built brand-safety enforcement workflows covering hundreds of marketplace risk policies across YouTube videos",
      "Launched creator warning and education programs to deter repeat abuse while supporting legitimate creators",
    ],
    reflectionPrompt:
      "Three-sided marketplaces are a fascinating safety puzzle: viewers want trust, creators want creative freedom, and merchants want reliability.",
  },
  {
    id: "youtube-communities",
    period: "Jul 2024 – Sep 2025",
    role: "Product Manager — Trust & Safety (YouTube Community Abuse)",
    org: "YouTube",
    location: "San Francisco, CA",
    status: "COMPLETED",
    summary:
      "Protected YouTube Communities — Comments, LiveChat, and Posts — against both scaled human spam operations and emerging AI-driven attackers.",
    focusAreas: [
      "Pivoted comment abuse defense toward AI-driven attacks using behavioral modeling and rapid adversarial red-teaming",
      "Significantly reduced comment abuse while improving detection recall across creator communities",
      "Instituted trust-based proportionate access to curb automated cross-platform abuse while keeping friction near zero for legitimate users",
    ],
  },
  {
    id: "google-protections",
    period: "Aug 2022 – Jun 2024",
    role: "Product Manager — Authorization & Authentication Platform",
    org: "Google Protections Platform",
    location: "Bay Area, CA",
    status: "SVP_AWARD",
    summary:
      "Built scalable anti-abuse and account-hijacking defense platforms protecting high-risk actions across Google's consumer and enterprise ecosystem.",
    focusAreas: [
      "Created a first-party trust-based access platform for Google Accounts to stop spammy sign-ups before they cause harm",
      "Expanded Google's defense-in-depth ReAuthentication service across 100+ sensitive actions spanning Chrome Autofill, Google Ads, Google Store, and more (Google SVP Award)",
      "Led Google Play in Korea to a risk-based passwordless authentication experience, balancing security and regulatory requirements",
    ],
  },
  {
    id: "gmail-security",
    period: "Jul 2021 – Aug 2022",
    role: "Product Manager — Account Health & Security",
    org: "Gmail / Google Accounts",
    location: "Bay Area, CA",
    status: "SVP_AWARD",
    summary:
      "Focused on a clear mission: making sure rightful users never lose access to their accounts — and helping hijacked users recover quickly.",
    focusAreas: [
      "Dramatically improved account recovery success for hijacked users, including high-profile YouTube creators",
      "Expanded account reachability for over a billion accounts via SMS and native recovery notifications",
      "Designed Account Security settings powering large-scale auto-enrollment into 2-Factor Authentication (Google SVP Award)",
    ],
  },
  {
    id: "gmail-support-ops",
    period: "Nov 2015 – Jul 2021",
    role: "Product Support Manager — Account Security & Safety",
    org: "Google",
    location: "Hyderabad & Bay Area",
    status: "FOUNDATIONS",
    summary:
      "Led Account Recovery support operations for Google Accounts — learning firsthand how human-in-the-loop systems, signal quality, and thoughtful UX scale to hundreds of millions of users.",
    focusAreas: [
      "Pioneered self-serve authorable workflows so operations leads could adapt rapidly to new abuse patterns",
      "Automated the vast majority of manual reviews through high-precision signal generation while dramatically lowering defect rates",
      "Built personalized account-security nudges and faster recovery flows used by tens of millions of people every year",
    ],
  },
  {
    id: "startup-roots",
    period: "2013 – 2015",
    role: "Co-founder (RentOurWay) · First Employee (PropheSee)",
    org: "Early Startups",
    location: "India",
    status: "STARTUP_ROOTS",
    summary:
      "Cut my teeth building products from scratch before Google — co-founding a student rental-sharing marketplace (later acquired) and joining a digital media analytics startup as employee #1.",
    focusAreas: [
      "RentOurWay (Co-founder, Acquired): Built a student cab-sharing ('drop pairing') and apartment marketplace with 360° remote home viewing",
      "PropheSee (First Employee, Product & Client Strategy): Built cross-platform social analytics, sentiment tools, and automated brand reports",
      "B.Tech in Electrical & Electronics Engineering — Manipal Institute of Technology",
    ],
  },
];

export const PM_PRINCIPLES = [
  {
    code: "01",
    title: "Faster is better, safer is best",
    detail:
      "Speed matters — especially against adaptive attackers — but safety has to be an equal partner to capability. The best systems protect people without breaking the experience for honest users.",
  },
  {
    code: "02",
    title: "Use humans to bootstrap smart automation",
    detail:
      "For messy 0→1 problems, don't wait for a mythical perfect model. Start with sharp human-in-the-loop judgment, measure label precision obsessively, and turn those signals into scalable automation.",
  },
  {
    code: "03",
    title: "Think like an adversary, ship like a builder",
    detail:
      "Every platform gets stress-tested by motivated edge cases. Pairing adversarial thinking with hands-on AI prototyping lets you test ideas in hours instead of debating slides for months.",
  },
];

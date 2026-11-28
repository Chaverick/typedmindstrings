export interface NoteEntry {
  id: string;
  fileName: string;
  title: string;
  date: string;
  status: "PUBLISHED" | "DRAFT_IN_PROGRESS";
  content: string;
}

export const NOTES: NoteEntry[] = [
  {
    id: "ship-ship-ship",
    fileName: "README_SHIP.TXT",
    title: "Ship, Ship, Ship!",
    date: "Pinned Note",
    status: "PUBLISHED",
    content: `If you reach this website before I intend for you to, you might find really random stuff here.

That is because I am still building this website — and honestly, it will probably never be "ready".

But so what? Ship, Ship, Ship!

Welcome to typedmindstrings: a living desktop for half-formed ideas, AI experiments, product notes, and things I'm curious about right now.

— Armaan`,
  },
  {
    id: "ts-youtube-vs-google",
    fileName: "YOUTUBE_TS_NOTES.TXT",
    title: "Trust & Safety @ YouTube vs. Core Google",
    date: "Draft · Outline",
    status: "DRAFT_IN_PROGRESS",
    content: `[WORKING DRAFT — edit in src/data/notes.ts]

Working on YouTube Communities (Comments, LiveChat, Posts, Fan Communities) gives you a front-row seat to the internet at full speed.

A few threads I'm unpacking in this essay:
- Why spam isn't a static bug — it's an adaptive opponent.
- Creator communities are living ecosystems: heavy-handed fixes break real human moments, while under-reacting erodes trust fast.
- How Trust & Safety forces you to combine policy, systems, ML, and empathy in the same room.

(Full essay coming soon — or bug me on X @MindString to finish it!)`,
  },
  {
    id: "pm-identity",
    fileName: "3_YEARS_AS_PM.TXT",
    title: "How My Idea of Myself as a PM Changed Over Time",
    date: "Draft · Outline",
    status: "DRAFT_IN_PROGRESS",
    content: `[WORKING DRAFT — edit in src/data/notes.ts]

Reflections across Google & YouTube on how product management shifts over the years:

- Early on, you think the job is having the cleanest doc and the sharpest answer.
- Later, you realize the job is asking the uncomfortable question nobody named yet — and creating clarity so great teams can move fast.
- Now, with AI prototyping, PMs can go back to building tactile things directly instead of only describing them.

(More thoughts brewing here.)`,
  },
  {
    id: "scratchpad",
    fileName: "YOUR_SCRATCHPAD.TXT",
    title: "Visitor Scratchpad (Editable!)",
    date: "Local Browser Memory",
    status: "PUBLISHED",
    content: `Leave yourself a note, test typing in Notepad 98, or jot down an idea while exploring Armaan's computer.

Anything you type in this file stays saved locally in your own browser!

> `,
  },
];

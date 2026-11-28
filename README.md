# typedmindstrings OS 98

Personal interactive Windows 98 × Y2K desktop website for **Armaan Shahanshah** — deployed automatically to [typedmindstrings.com](https://typedmindstrings.com) via GitHub Pages.

## Tech Stack
- **Next.js 15** (Static Export to `./out`)
- **React 19 + TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **Web Audio API** (zero-dependency retro sound synthesizer)

## Quick Content Editing Guide
All personal copy and structured items live in `src/data/`:

- `src/data/profile.ts` — Name, bio, Start Menu summary, social handles (`LinkedIn`, `X`, `Threads`, `Instagram`, `GitHub`, `Book Time`), wallpapers, and system notifications
- `src/data/work.ts` — Career chapters (`WORK.EXE`) and PM principles
- `src/data/projects.ts` — `Projects` folder items, `AI Lab` experiments, `The Workshop` shelf, and `Recycle Bin` lessons
- `src/data/notes.ts` — `Notepad` essays and drafts
- `public/images/` — Swap `sf-y2k-wallpaper.jpg`, `retro-desk.jpg`, or `workshop-craft.jpg` with your own photos anytime

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Deploy
Pushing to `main` automatically runs `.github/workflows/deploy.yml`, builds the static export (`npm run build`), and publishes `./out` to GitHub Pages.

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

- `src/data/profile.ts` — Name, bio, Start Menu summary, social handles (`LinkedIn`, `X`, `Threads`, `Instagram`, `GitHub`, `Pay It Forward`), wallpapers, and system notifications
- `src/data/work.ts` — Career chapters (`WORK.EXE`) and PM principles
- `src/data/projects.ts` — Merged `Projects & AI Lab` items, `Quick Q&A`, and `Recycle Bin` lessons
- `public/images/` — Swap `sf-y2k-wallpaper.jpg` with your own wallpaper anytime

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Deploy
Pushing to `main` automatically runs `.github/workflows/deploy.yml`, builds the static export (`npm run build`), and publishes `./out` to GitHub Pages.

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE, SOCIAL_PROFILES, type SocialProfile } from "@/data/profile";
import type { AppId } from "@/lib/windowTypes";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface MyComputerWindowProps {
  onOpenApp: (id: AppId, socialTab?: SocialProfile["id"]) => void;
  onTriggerError: () => void;
}

const FEATURED_DESTINATIONS: Array<{
  id: AppId;
  title: string;
  desc: string;
  icon: Parameters<typeof PixelIcon>[0]["type"];
}> = [
  {
    id: "work",
    title: "WORK.EXE",
    desc: "YouTube Trust & Safety, Google PM journey & principles",
    icon: "work",
  },
  {
    id: "projects",
    title: "Projects",
    desc: "Still Rhythm, Sub-vocalization & public GitHub builds",
    icon: "folder",
  },
  {
    id: "ai-lab",
    title: "AI Lab",
    desc: "On-device AI prototypes, vibe coding & Q&A oracle",
    icon: "ai-lab",
  },
  {
    id: "workshop",
    title: "The Workshop",
    desc: "Pottery wheel-throwing, crafts & fitness comeback",
    icon: "workshop",
  },
];

const ALL_DRIVES: Array<{
  id: AppId;
  drive: string;
  label: string;
  desc: string;
  icon: Parameters<typeof PixelIcon>[0]["type"];
}> = [
  { id: "work", drive: "C:\\", label: "WORK.EXE", desc: "Product & Trust & Safety", icon: "work" },
  { id: "projects", drive: "D:\\", label: "Projects", desc: "5 shipped & prototype builds", icon: "folder" },
  { id: "ai-lab", drive: "E:\\", label: "AI Lab", desc: "Experiments & Oracle toy", icon: "ai-lab" },
  { id: "workshop", drive: "F:\\", label: "The Workshop", desc: "Making things with hands", icon: "workshop" },
  { id: "ie-browser", drive: "W:\\", label: "Social Portals", desc: "LinkedIn, X, Threads, IG", icon: "ie" },
  { id: "notepad", drive: "N:\\", label: "Notepad", desc: "Essays & live scratchpad", icon: "notepad" },
  { id: "terminal", drive: "Z:\\", label: "MS-DOS Prompt", desc: "Interactive CLI & Easter eggs", icon: "terminal" },
  { id: "recycle-bin", drive: "R:\\", label: "Recycle Bin", desc: "Abandoned ideas & lessons", icon: "recycle" },
  { id: "contact", drive: "M:\\", label: "Contact", desc: "Book time or send a note", icon: "contact" },
];

export function MyComputerWindow({ onOpenApp, onTriggerError }: MyComputerWindowProps) {
  const [tab, setTab] = useState<"about" | "drives" | "specs">("about");

  return (
    <div className="flex flex-col h-full min-h-0 gap-2">
      {/* Clear, Spacious Interactive Tab Bar */}
      <div className="flex items-center gap-2 px-1 pt-0.5 flex-wrap">
        {(
          [
            { id: "about", label: "Overview" },
            { id: "drives", label: "All Folders (9)" },
            { id: "specs", label: "System Specs" },
          ] as const
        ).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-[14px] font-semibold transition-all ${
                active
                  ? "win-btn-primary"
                  : "win-btn text-[#29221b] hover:text-[#113cb0]"
              }`}
            >
              {t.label}
            </button>
          );
        })}

        <a
          href={PROFILE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="win-btn px-4 py-2 text-[14px] font-semibold text-[#113cb0] ml-auto"
        >
          📅 Book Time ↗
        </a>
      </div>

      {/* Main Window Body */}
      <div className="flex-1 min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fdfbf6] p-4 sm:p-5 selectable-text">
        <AnimatePresence mode="wait">
          {tab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="space-y-4"
            >
              {/* Hero Header */}
              <div className="space-y-2 pb-4 border-b-2 border-[#e6dfd2]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#113cb0] text-[#c5ff4a] font-pixel text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-[#c5ff4a] animate-pulse" />
                    SAN FRANCISCO, CA
                  </span>
                  <span className="font-mono-retro text-[13px] font-semibold text-[#b85c38]">
                    {PROFILE.role}
                  </span>
                </div>

                <h1 className="font-pixel text-2xl sm:text-[26px] text-[#1e1812] leading-tight pt-0.5">
                  Hey, I&apos;m {PROFILE.name}.
                </h1>

                <p className="text-[15px] sm:text-[15.5px] text-[#2f2821] leading-[1.6] max-w-2xl">
                  {PROFILE.introParagraphs[0]}
                </p>
                <p className="text-[14.5px] text-[#4c4339] leading-[1.6] max-w-2xl">
                  {PROFILE.introParagraphs[1]}
                </p>
              </div>

              {/* Interactive Destination Cards — Unmistakably Clickable */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-pixel text-[12px] tracking-wider uppercase text-[#5c5246]">
                    Start Exploring — Click Any Card
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab("drives")}
                    className="text-[13px] font-semibold text-[#113cb0] hover:underline"
                  >
                    See all 9 apps →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {FEATURED_DESTINATIONS.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => onOpenApp(dest.id)}
                      className="win-btn group p-4 text-left flex items-start gap-3.5 hover:border-[#113cb0]"
                    >
                      <div className="shrink-0 mt-0.5 transition-transform duration-150 group-hover:scale-110">
                        <PixelIcon type={dest.icon} size={38} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-pixel text-[13px] text-[#1e1812] group-hover:text-[#113cb0]">
                            {dest.title}
                          </span>
                          <span className="text-[15px] font-bold text-[#113cb0] transition-transform duration-150 group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#584f44] leading-snug mt-1">
                          {dest.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Direct Social Bar — Opens Inside IE 98 */}
              <div className="pt-4 border-t-2 border-[#e6dfd2] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-pixel text-[11px] uppercase tracking-wider text-[#5c5246]">
                    Social Profiles (Opens in IE 98)
                  </span>
                  <span className="font-mono-retro text-[12px] text-[#6d6255]">
                    &ldquo;Ship, Ship, Ship!&rdquo;
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SOCIAL_PROFILES.filter((s) => s.id !== "calendar").map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onOpenApp("ie-browser", s.id)}
                      className="win-btn px-3.5 py-2 text-[13.5px] font-semibold flex items-center gap-2 hover:text-[#113cb0]"
                    >
                      <span>{s.shortLabel}</span>
                      <span className="text-[11px] opacity-65">→</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {tab === "drives" && (
            <motion.div
              key="drives"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="space-y-4"
            >
              <p className="text-[15px] text-[#4c4339]">
                Every folder and application mounted on Armaan&apos;s machine. Click any drive to
                open it immediately:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {ALL_DRIVES.map((drive) => (
                  <button
                    key={drive.id}
                    type="button"
                    onClick={() => onOpenApp(drive.id)}
                    className="win-btn group p-4 text-left flex flex-col gap-2.5 hover:border-[#113cb0]"
                  >
                    <div className="flex items-center justify-between w-full">
                      <PixelIcon type={drive.icon} size={36} />
                      <span className="font-mono-retro text-[12px] font-bold px-2 py-0.5 bg-[#e6dfd2] text-[#5c5246]">
                        {drive.drive}
                      </span>
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-[#1e1812] group-hover:text-[#113cb0]">
                        {drive.label}
                      </div>
                      <div className="text-[13px] text-[#5c5246] mt-0.5 leading-snug">
                        {drive.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "specs" && (
            <motion.div
              key="specs"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="space-y-5"
            >
              <div className="flex items-center gap-4 pb-4 border-b-2 border-[#e6dfd2]">
                <PixelIcon type="computer" size={48} />
                <div>
                  <h2 className="font-pixel text-base text-[#113cb0]">{PROFILE.osName}</h2>
                  <p className="font-mono-retro text-[13px] text-[#5c5246] mt-0.5">
                    {PROFILE.osBuild}
                  </p>
                </div>
              </div>

              <div className="border-2 border-[#c9bfb0] divide-y divide-[#e6dfd2] bg-[#faf6ee]">
                {PROFILE.systemSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5 text-[14.5px]"
                  >
                    <span className="font-mono-retro font-semibold text-[#5c5246] sm:w-44 shrink-0">
                      {spec.label}
                    </span>
                    <span className="text-[#1e1812] font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={PROFILE.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] font-semibold text-[#113cb0] underline"
                >
                  ♫ Playlist: {PROFILE.playlistTitle} ↗
                </a>
                <button
                  type="button"
                  onClick={onTriggerError}
                  className="win-btn px-4 py-2 text-[13.5px] font-semibold"
                >
                  Run System Diagnostics...
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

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
    desc: "10+ years across YouTube Shopping T&S, Community Safety, Google Security & startups.",
    icon: "work",
  },
  {
    id: "projects",
    title: "Projects & AI Lab",
    desc: "Calm flight search, private habit companions, quiet AI ideas & quick Q&A.",
    icon: "ai-lab",
  },
  {
    id: "ie-browser",
    title: "Social Profiles",
    desc: "LinkedIn, X (@MindString), Threads, Instagram, and GitHub in one browser.",
    icon: "ie",
  },
  {
    id: "contact",
    title: "Pay It Forward & Contact",
    desc: "Grab an open Pay It Forward slot on my calendar or send a quick message.",
    icon: "contact",
  },
];

const ALL_DRIVES: Array<{
  id: AppId;
  drive: string;
  label: string;
  desc: string;
  icon: Parameters<typeof PixelIcon>[0]["type"];
}> = [
  { id: "work", drive: "C:\\", label: "WORK.EXE", desc: "6 chapters · Sr. PM @ YouTube", icon: "work" },
  { id: "projects", drive: "D:\\", label: "Projects & AI Lab", desc: "5 active builds · 4 live apps", icon: "ai-lab" },
  { id: "ie-browser", drive: "W:\\", label: "Social Portals", desc: "LinkedIn, X, Threads, Instagram", icon: "ie" },
  { id: "contact", drive: "M:\\", label: "Pay It Forward / Contact", desc: "Book time or send a note", icon: "contact" },
  { id: "terminal", drive: "Z:\\", label: "MS-DOS Prompt", desc: "Interactive CLI & Easter eggs", icon: "terminal" },
  { id: "recycle-bin", drive: "R:\\", label: "Recycle Bin", desc: "Abandoned ideas & lessons", icon: "recycle" },
];

export function MyComputerWindow({ onOpenApp, onTriggerError }: MyComputerWindowProps) {
  const [tab, setTab] = useState<"about" | "drives" | "specs">("about");

  return (
    <div className="flex flex-col h-full min-h-0 gap-2.5">
      {/* Clean Top Action Bar */}
      <div className="flex items-center gap-2 px-1 flex-wrap">
        {(
          [
            { id: "about", label: "Overview" },
            { id: "drives", label: "All Folders (6)" },
            { id: "specs", label: "System Specs" },
          ] as const
        ).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-[14.5px] font-semibold transition-all ${
                active
                  ? "win-btn-primary"
                  : "win-btn text-[#171310] hover:text-[#103bb5]"
              }`}
            >
              {t.label}
            </button>
          );
        })}

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenApp("display")}
            className="win-btn px-3.5 py-2 text-[14px] font-semibold hidden sm:inline-flex items-center gap-1.5"
          >
            <span>🎨</span>
            <span>Wallpaper</span>
          </button>
          <a
            href={PROFILE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn-primary px-4 py-2 text-[14.5px] font-semibold"
          >
            📅 Book Pay It Forward ↗
          </a>
        </div>
      </div>

      {/* Expansive Editorial Canvas */}
      <div className="flex-1 min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fffefb] p-6 sm:p-8 selectable-text">
        <AnimatePresence mode="wait">
          {tab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-8 items-start max-w-[1260px] mx-auto"
            >
              {/* Left Editorial Story + Big Destination Grid */}
              <div className="space-y-7 min-w-0">
                {/* Hero Greeting */}
                <div className="space-y-3.5 pb-6 border-b border-[#e5ded2]">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#103bb5] text-[#c5ff4a] font-pixel text-[11px]">
                      <span className="w-2 h-2 rounded-full bg-[#c5ff4a] animate-pulse" />
                      SAN FRANCISCO, CA
                    </span>
                    <span className="text-[15px] font-bold text-[#b4532e]">
                      {PROFILE.role}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-[38px] font-bold tracking-[-0.025em] text-[#171310] leading-[1.15]">
                    Hey, I&apos;m {PROFILE.name}.
                  </h1>

                  <p className="text-[16.5px] sm:text-[17px] text-[#241e19] leading-[1.7] max-w-2xl">
                    {PROFILE.introParagraphs[0]}
                  </p>
                  <p className="text-[16px] text-[#453d34] leading-[1.7] max-w-2xl">
                    {PROFILE.introParagraphs[1]}
                  </p>
                </div>

                {/* Big, Clear Interactive App Cards */}
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#52493f]">
                      Explore My Computer
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab("drives")}
                      className="text-[14.5px] font-bold text-[#103bb5] hover:underline"
                    >
                      View all folders →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {FEATURED_DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => onOpenApp(dest.id)}
                        className="win-btn group p-5 text-left flex items-start gap-4"
                      >
                        <div className="shrink-0 mt-0.5 transition-transform duration-150 group-hover:scale-110">
                          <PixelIcon type={dest.icon} size={44} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[17px] font-bold text-[#171310] group-hover:text-[#103bb5]">
                              {dest.title}
                            </span>
                            <span className="text-[18px] font-bold text-[#103bb5] transition-transform duration-150 group-hover:translate-x-1">
                              →
                            </span>
                          </div>
                          <p className="text-[14.5px] text-[#4e453b] leading-relaxed mt-1.5">
                            {dest.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direct Social Links Bar */}
                <div className="pt-5 border-t border-[#e5ded2] space-y-3">
                  <div className="text-[13.5px] font-bold uppercase tracking-[0.08em] text-[#52493f]">
                    Connect &amp; Profiles (Opens in IE 98)
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {SOCIAL_PROFILES.filter((s) => s.id !== "calendar").map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onOpenApp("ie-browser", s.id)}
                        className="win-btn px-4 py-2.5 text-[14.5px] font-semibold flex items-center gap-2"
                      >
                        <span>{s.shortLabel}</span>
                        <span className="text-[#103bb5]">→</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Tight Snapshot + Pay It Forward Booking Card + Now Playing */}
              <div className="space-y-5">
                {/* Clean Snapshot */}
                <div className="bg-[#f8f4ec] border-2 border-[#1e1914] shadow-[5px_6px_0_rgba(23,19,16,0.14)] p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2 border-b border-[#dfd7ca] pb-2.5">
                    <span className="font-mono-retro text-[12px] font-bold uppercase tracking-wider text-[#103bb5]">
                      SNAPSHOT.SYS
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenApp("work")}
                      className="text-[13px] font-bold text-[#103bb5] hover:underline"
                    >
                      Full Timeline →
                    </button>
                  </div>
                  <dl className="space-y-3">
                    {PROFILE.snapshotHighlights.map((item) => (
                      <div key={item.label}>
                        <dt className="font-mono-retro text-[11.5px] uppercase tracking-wider text-[#665b4e] font-semibold">
                          {item.label}
                        </dt>
                        <dd className="text-[14.5px] font-semibold text-[#171310] leading-snug mt-0.5">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Pay It Forward Booking Card */}
                <div className="bg-[#103bb5] text-[#ffffff] border-2 border-[#1e1914] shadow-[5px_6px_0_rgba(23,19,16,0.16)] p-5 space-y-3">
                  <div className="font-pixel text-[10.5px] text-[#c5ff4a]">
                    PAY IT FORWARD APPOINTMENTS
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[#e3ecff]">
                    Happy to chat about Product Management, Trust &amp; Safety, AI tinkering, or
                    navigating tech careers. Grab an open slot directly on my calendar.
                  </p>
                  <a
                    href={PROFILE.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win-btn block text-center py-2.5 px-4 text-[14.5px] font-bold text-[#171310]"
                  >
                    📅 Book a Pay It Forward Slot ↗
                  </a>
                </div>

                {/* Warm Ship Note */}
                <div className="bg-[#fbf0b3] border-2 border-[#857b6e] shadow-[4px_5px_0_rgba(23,19,16,0.12)] p-4 space-y-2">
                  <div className="font-mono-retro text-[12px] font-bold text-[#5c4e1f]">
                    📌 NOTE_TO_VISITOR.TXT
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[#2c2512]">
                    &ldquo;{PROFILE.introParagraphs[2]}&rdquo;
                  </p>
                  <div className="pt-0.5 text-[13.5px] font-bold text-[#b4532e]">
                    — {PROFILE.shipMotto}
                  </div>
                </div>

                {/* Now Playing Deck */}
                <div className="bg-[#1b1815] border-2 border-[#1e1914] p-4 text-[#ffffff] space-y-2">
                  <div className="flex items-center justify-between font-mono-retro text-[11.5px] text-[#a89f91]">
                    <span className="text-[#1fc7ff] font-semibold">NOW PLAYING</span>
                    <span>YOUTUBE MUSIC</span>
                  </div>
                  <div className="text-[16px] font-bold truncate">
                    ♫ {PROFILE.playlistTitle}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-end gap-[3px] h-4" aria-hidden="true">
                      {[55, 85, 40, 100, 70, 45, 90, 60].map((h, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${h}%` }}
                          className="w-1.5 bg-[#c5ff4a] block"
                        />
                      ))}
                    </div>
                    <a
                      href={PROFILE.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13.5px] font-bold text-[#c5ff4a] hover:underline"
                    >
                      Listen on YT Music ↗
                    </a>
                  </div>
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
              className="space-y-5 max-w-5xl mx-auto"
            >
              <div>
                <h2 className="text-2xl font-bold text-[#171310]">All Mounted Folders &amp; Apps</h2>
                <p className="text-[15.5px] text-[#52493f] mt-1">
                  Click any folder or application on Armaan&apos;s computer to open it immediately.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ALL_DRIVES.map((drive) => (
                  <button
                    key={drive.id}
                    type="button"
                    onClick={() => onOpenApp(drive.id)}
                    className="win-btn group p-5 text-left flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between w-full">
                      <PixelIcon type={drive.icon} size={42} />
                      <span className="font-mono-retro text-[12.5px] font-bold px-2.5 py-0.5 bg-[#ebe5da] text-[#52493f]">
                        {drive.drive}
                      </span>
                    </div>
                    <div>
                      <div className="text-[17px] font-bold text-[#171310] group-hover:text-[#103bb5]">
                        {drive.label}
                      </div>
                      <div className="text-[14.5px] text-[#52493f] mt-1 leading-snug">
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
              className="space-y-6 max-w-3xl mx-auto"
            >
              <div className="flex items-center gap-4 pb-5 border-b border-[#e5ded2]">
                <PixelIcon type="computer" size={56} />
                <div>
                  <h2 className="text-2xl font-bold text-[#103bb5]">{PROFILE.osName}</h2>
                  <p className="font-mono-retro text-[14px] text-[#52493f] mt-0.5">
                    {PROFILE.osBuild}
                  </p>
                </div>
              </div>

              <div className="border-2 border-[#d3cabd] divide-y divide-[#e5ded2] bg-[#faf7f0]">
                {PROFILE.systemSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 text-[16px]"
                  >
                    <span className="font-semibold text-[#52493f] sm:w-48 shrink-0">
                      {spec.label}
                    </span>
                    <span className="text-[#171310] font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={PROFILE.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15.5px] font-bold text-[#103bb5] underline"
                >
                  ♫ Playlist: {PROFILE.playlistTitle} ↗
                </a>
                <button
                  type="button"
                  onClick={onTriggerError}
                  className="win-btn px-4 py-2.5 text-[14.5px] font-semibold"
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

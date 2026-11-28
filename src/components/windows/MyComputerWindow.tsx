"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/profile";
import type { AppId } from "@/lib/windowTypes";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface MyComputerWindowProps {
  onOpenApp: (id: AppId) => void;
  onTriggerError: () => void;
}

export function MyComputerWindow({ onOpenApp, onTriggerError }: MyComputerWindowProps) {
  const [tab, setTab] = useState<"about" | "specs" | "drives">("about");

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Classic Win98 Tabs */}
      <div className="flex items-end gap-1 px-1 pt-0.5">
        {(
          [
            { id: "about", label: "General (About Me)" },
            { id: "specs", label: "System Specs" },
            { id: "drives", label: "Drives (C:\\)" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1 text-xs font-medium border-t-2 border-x-2 transition-colors ${
              tab === t.id
                ? "bg-[#ece5d8] border-t-[#fffdf8] border-l-[#fffdf8] border-r-[#2b241d] -mb-[1px] z-10 font-semibold text-[#1038a8]"
                : "bg-[#d5ccbe] border-t-[#f4efe6] border-l-[#f4efe6] border-r-[#7a7062] text-[#4b433a] hover:bg-[#e2dacd]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      <div className="flex-1 min-h-0 overflow-y-auto win-scroll win-raised bg-[#ece5d8] p-4 selectable-text">
        {tab === "about" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              {/* Retro Desk Photo Frame */}
              <div className="win-sunken p-1.5 bg-[#fbf8f1] shrink-0 w-full sm:w-44">
                <img
                  src="/images/retro-desk.jpg"
                  alt="Armaan's San Francisco desk archive aesthetic"
                  className="w-full h-32 object-cover block"
                />
                <div className="mt-1 flex items-center justify-between font-mono-retro text-[10px] text-[#665c4f]">
                  <span>SF_DESK_98.JPG</span>
                  <button
                    type="button"
                    onClick={() => onOpenApp("photo-viewer")}
                    className="underline text-[#1038a8]"
                  >
                    Zoom
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#1038a8] text-[#c5ff4a] font-pixel text-[10px]">
                  <span>ONLINE</span>
                  <span>·</span>
                  <span>{PROFILE.location.toUpperCase()}</span>
                </div>
                <h1 className="font-pixel text-lg sm:text-xl text-[#221c16] pt-1">
                  {PROFILE.name}
                </h1>
                <p className="font-mono-retro text-xs text-[#b85c38] font-semibold">
                  {PROFILE.role}
                </p>
                <p className="text-xs sm:text-[13px] text-[#3a322a] leading-relaxed pt-1">
                  {PROFILE.introParagraphs[0]}
                </p>
              </div>
            </div>

            <div className="win-sunken p-3 bg-[#fbf8f1] space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#2d261f]">
              <p>{PROFILE.introParagraphs[1]}</p>
              <p className="font-mono-retro text-[12px] text-[#1038a8] border-l-2 border-[#1038a8] pl-2.5">
                &ldquo;{PROFILE.introParagraphs[2]}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenApp("work")}
                className="win-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
              >
                <PixelIcon type="work" size={16} />
                Open WORK.EXE
              </button>
              <button
                type="button"
                onClick={() => onOpenApp("ai-lab")}
                className="win-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
              >
                <PixelIcon type="ai-lab" size={16} />
                Explore AI Lab
              </button>
              <button
                type="button"
                onClick={() => onOpenApp("ie-browser")}
                className="win-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
              >
                <PixelIcon type="ie" size={16} />
                Social Profiles
              </button>
              <a
                href={PROFILE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn px-3 py-1.5 text-xs font-semibold text-[#1038a8]"
              >
                📅 Book Time ↗
              </a>
            </div>
          </div>
        )}

        {tab === "specs" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[#c4baab]">
              <PixelIcon type="computer" size={40} />
              <div>
                <h2 className="font-pixel text-sm text-[#1038a8]">{PROFILE.osName}</h2>
                <p className="font-mono-retro text-xs text-[#665c4f]">{PROFILE.osBuild}</p>
              </div>
            </div>

            <div className="win-sunken bg-[#fbf8f1] divide-y divide-[#e2dacd]">
              {PROFILE.systemSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="px-3 py-2 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs"
                >
                  <span className="font-mono-retro font-semibold text-[#665c4f] sm:w-36 shrink-0">
                    {spec.label}:
                  </span>
                  <span className="text-[#221c16]">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-mono-retro text-[11px] text-[#665c4f]">
                Music Playlist:{" "}
                <a
                  href={PROFILE.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#1038a8]"
                >
                  {PROFILE.playlistTitle} ↗
                </a>
              </span>
              <button
                type="button"
                onClick={onTriggerError}
                className="win-btn px-2.5 py-1 text-[11px] font-mono-retro"
              >
                Run Diagnostics...
              </button>
            </div>
          </div>
        )}

        {tab === "drives" && (
          <div className="space-y-3">
            <p className="font-mono-retro text-xs text-[#5c5246]">
              Double-click or tap any mounted drive on Armaan&apos;s machine:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: "work", label: "C:\\WORK.EXE", sub: "PM & T&S", icon: "work" },
                  { id: "projects", label: "D:\\PROJECTS", sub: "5 builds", icon: "folder" },
                  { id: "ai-lab", label: "E:\\AI_LAB", sub: "Experiments", icon: "ai-lab" },
                  { id: "workshop", label: "F:\\WORKSHOP", sub: "Hands-on", icon: "workshop" },
                  { id: "notepad", label: "G:\\NOTEPAD", sub: "Mindstrings", icon: "notepad" },
                  { id: "terminal", label: "Z:\\MS-DOS", sub: "CLI Shell", icon: "terminal" },
                ] as const
              ).map((drive) => (
                <button
                  key={drive.id}
                  type="button"
                  onClick={() => onOpenApp(drive.id)}
                  className="win-sunken bg-[#fbf8f1] hover:bg-[#e7f0ff] p-3 flex flex-col items-center text-center gap-1.5 transition-colors"
                >
                  <PixelIcon type={drive.icon} size={32} />
                  <span className="font-mono-retro text-[11px] font-semibold text-[#221c16]">
                    {drive.label}
                  </span>
                  <span className="text-[10px] text-[#665c4f]">{drive.sub}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

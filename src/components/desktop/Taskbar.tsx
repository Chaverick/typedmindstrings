"use client";

import React, { useEffect, useState } from "react";
import type { AppId, WindowState } from "@/lib/windowTypes";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: AppId | null;
  startOpen: boolean;
  soundMuted: boolean;
  crtEnabled: boolean;
  iconMap: Record<AppId, Parameters<typeof PixelIcon>[0]["type"]>;
  onToggleStart: () => void;
  onSelectWindow: (id: AppId) => void;
  onToggleSound: () => void;
  onToggleCrt: () => void;
  onOpenScreensaver: () => void;
  onQuickOpen: (id: AppId) => void;
  onClockEasterEgg: () => void;
}

export function Taskbar({
  windows,
  activeWindowId,
  startOpen,
  soundMuted,
  crtEnabled,
  iconMap,
  onToggleStart,
  onSelectWindow,
  onToggleSound,
  onToggleCrt,
  onOpenScreensaver,
  onQuickOpen,
  onClockEasterEgg,
}: TaskbarProps) {
  const [clock, setClock] = useState<string>("--:--");
  const [clockClicks, setClockClicks] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Los_Angeles",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setClock(formatted);
      } catch {
        setClock(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleClockClick = () => {
    const next = clockClicks + 1;
    if (next >= 5) {
      setClockClicks(0);
      onClockEasterEgg();
    } else {
      setClockClicks(next);
    }
  };

  const openWindows = windows.filter((w) => w.isOpen);

  return (
    <footer className="win-raised fixed bottom-0 left-0 right-0 h-[56px] z-[900] flex items-center justify-between gap-3 px-3 py-1.5 border-t-2 border-[#1e1914]">
      {/* Left: Start + Pinned Utilities + Open Windows */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <button
          id="start-button"
          type="button"
          onClick={onToggleStart}
          className={`h-[40px] px-4 flex items-center gap-2 shrink-0 font-bold text-[14.5px] tracking-tight ${
            startOpen ? "win-btn-primary" : "win-btn"
          }`}
        >
          <PixelIcon type="win-flag" size={22} />
          <span>Start</span>
        </button>

        <div className="hidden md:block h-7 w-[1.5px] bg-[#c9bfb0]" />

        {/* Quick Launch Pinned Buttons */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            title="Internet Explorer — Social Profiles"
            onClick={() => onQuickOpen("ie-browser")}
            className="win-btn h-[38px] px-3 flex items-center gap-2 text-[14px] font-semibold"
          >
            <PixelIcon type="ie" size={20} />
            <span>Socials</span>
          </button>
          <button
            type="button"
            title="Wallpaper & Display Settings"
            onClick={() => onQuickOpen("display")}
            className="win-btn h-[38px] px-3 flex items-center gap-2 text-[14px] font-semibold"
          >
            <PixelIcon type="display" size={20} />
            <span>Wallpaper</span>
          </button>
          <button
            type="button"
            title="MS-DOS Prompt"
            onClick={() => onQuickOpen("terminal")}
            className="win-btn h-[38px] px-3 flex items-center gap-2 text-[14px] font-semibold"
          >
            <PixelIcon type="terminal" size={20} />
            <span>Terminal</span>
          </button>
        </div>

        <div className="h-7 w-[1.5px] bg-[#c9bfb0] shrink-0" />

        {/* Open Window Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar min-w-0 flex-1">
          {openWindows.map((win) => {
            const focused = activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onSelectWindow(win.id)}
                className={`h-[38px] px-3.5 flex items-center gap-2 text-left min-w-[140px] max-w-[260px] shrink-0 text-[14px] truncate ${
                  focused
                    ? "win-btn-primary font-semibold"
                    : "win-btn font-semibold text-[#171310]"
                }`}
              >
                <PixelIcon type={iconMap[win.id]} size={18} className="shrink-0" />
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Clean System Tray */}
      <div className="bg-[#fdfbf7] border-[1.5px] border-[#857b6e] h-[40px] px-3.5 flex items-center gap-3 shrink-0 text-[14px]">
        <button
          type="button"
          title={soundMuted ? "Unmute retro sounds" : "Mute retro sounds"}
          onClick={onToggleSound}
          className="hover:opacity-75 transition-opacity text-base leading-none"
          aria-label="Toggle retro sound"
        >
          {soundMuted ? "🔇" : "🔊"}
        </button>

        <button
          type="button"
          title={crtEnabled ? "Turn off subtle CRT scanlines" : "Turn on subtle CRT scanlines"}
          onClick={onToggleCrt}
          className={`hidden sm:inline-flex items-center px-2 py-0.5 text-[12px] font-bold border transition-colors ${
            crtEnabled
              ? "border-[#103bb5] bg-[#103bb5] text-[#ffffff]"
              : "border-[#9e9486] bg-[#f0eadf] text-[#52493f]"
          }`}
        >
          CRT
        </button>

        <button
          type="button"
          title="Launch Starfield Screensaver"
          onClick={onOpenScreensaver}
          className="hidden sm:inline-block hover:opacity-75 text-base leading-none"
          aria-label="Launch Screensaver"
        >
          ✨
        </button>

        <button
          type="button"
          onClick={handleClockClick}
          title="San Francisco Time (PST) — click 5x for a surprise"
          className="font-mono-retro text-[13.5px] font-semibold text-[#171310] pl-3 border-l border-[#d3cabd] whitespace-nowrap"
        >
          {clock} SF
        </button>
      </div>
    </footer>
  );
}

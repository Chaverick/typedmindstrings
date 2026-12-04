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
    <footer className="win-raised fixed bottom-0 left-0 right-0 h-[56px] z-[900] flex items-center justify-between gap-3 px-2.5 py-1.5 border-t-2 border-[#fffefb]">
      {/* Left: Start + Pinned Utilities + Open Windows */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <button
          id="start-button"
          type="button"
          onClick={onToggleStart}
          className={`h-[40px] px-4 flex items-center gap-2 shrink-0 font-pixel text-[13px] tracking-wide ${
            startOpen ? "win-btn-pressed text-[#113cb0]" : "win-btn"
          }`}
        >
          <PixelIcon type="win-flag" size={22} />
          <span>Start</span>
        </button>

        {/* Divider */}
        <div className="hidden md:block h-7 w-[2px] border-l border-[#8a8072] border-r border-[#fffefb]" />

        {/* Quick Launch Pinned Buttons */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            title="Internet Explorer — Social Profiles"
            onClick={() => onQuickOpen("ie-browser")}
            className="win-btn h-[38px] px-2.5 flex items-center gap-1.5 text-[13px] font-medium"
          >
            <PixelIcon type="ie" size={20} />
            <span>Socials</span>
          </button>
          <button
            type="button"
            title="Wallpaper & Display Settings"
            onClick={() => onQuickOpen("display")}
            className="win-btn h-[38px] px-2.5 flex items-center gap-1.5 text-[13px] font-medium"
          >
            <PixelIcon type="display" size={20} />
            <span>Wallpaper</span>
          </button>
          <button
            type="button"
            title="MS-DOS Prompt"
            onClick={() => onQuickOpen("terminal")}
            className="win-btn h-[38px] px-2.5 flex items-center gap-1.5 text-[13px] font-medium"
          >
            <PixelIcon type="terminal" size={20} />
            <span>CLI</span>
          </button>
        </div>

        <div className="h-7 w-[2px] border-l border-[#8a8072] border-r border-[#fffefb] shrink-0" />

        {/* Open Window Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar min-w-0 flex-1">
          {openWindows.map((win) => {
            const focused = activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onSelectWindow(win.id)}
                className={`h-[38px] px-3 flex items-center gap-2 text-left min-w-[130px] max-w-[230px] shrink-0 text-[13px] truncate relative ${
                  focused
                    ? "win-btn-pressed font-semibold text-[#113cb0] border-t-[3px] border-t-[#113cb0]"
                    : "win-btn font-medium text-[#29221b]"
                }`}
              >
                <PixelIcon type={iconMap[win.id]} size={18} className="shrink-0" />
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Spacious System Tray */}
      <div className="win-sunken-soft h-[40px] px-3 flex items-center gap-3 shrink-0 text-[13px] font-mono-retro">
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
          className={`hidden sm:inline-flex items-center px-2 py-0.5 text-[12px] font-semibold border transition-colors ${
            crtEnabled
              ? "border-[#113cb0] bg-[#113cb0] text-[#fffefb]"
              : "border-[#8a8072] bg-[#e6dfd2] text-[#5c5246]"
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
          className="font-mono-retro text-[13px] font-semibold text-[#1e1812] pl-3 border-l border-[#c9bfb0] whitespace-nowrap"
        >
          {clock} SF
        </button>
      </div>
    </footer>
  );
}

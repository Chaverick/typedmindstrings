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
    <footer className="win-raised fixed bottom-0 left-0 right-0 h-[42px] z-[900] flex items-center justify-between gap-2 px-1.5 py-1">
      {/* Left: Start + Quick Launch + Window Tabs */}
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        <button
          id="start-button"
          type="button"
          onClick={onToggleStart}
          className={`win-btn h-[30px] px-2.5 flex items-center gap-1.5 shrink-0 font-pixel text-[11px] tracking-wide ${
            startOpen ? "win-btn-pressed" : ""
          }`}
        >
          <PixelIcon type="win-flag" size={16} />
          <span>Start</span>
        </button>

        {/* Divider */}
        <div className="hidden sm:block h-6 w-[2px] border-l border-[#7a7062] border-r border-[#fffdf8] mx-0.5" />

        {/* Quick Launch */}
        <div className="hidden md:flex items-center gap-1 shrink-0">
          <button
            type="button"
            title="Internet Explorer (Socials)"
            onClick={() => onQuickOpen("ie-browser")}
            className="p-1 hover:bg-[#d5ccbe] active:translate-y-[1px] transition-colors"
          >
            <PixelIcon type="ie" size={18} />
          </button>
          <button
            type="button"
            title="MS-DOS Prompt"
            onClick={() => onQuickOpen("terminal")}
            className="p-1 hover:bg-[#d5ccbe] active:translate-y-[1px] transition-colors"
          >
            <PixelIcon type="terminal" size={18} />
          </button>
          <button
            type="button"
            title="Display Properties (Wallpapers)"
            onClick={() => onQuickOpen("display")}
            className="p-1 hover:bg-[#d5ccbe] active:translate-y-[1px] transition-colors"
          >
            <PixelIcon type="display" size={18} />
          </button>
        </div>

        <div className="h-6 w-[2px] border-l border-[#7a7062] border-r border-[#fffdf8] mx-0.5 shrink-0" />

        {/* Open Window Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0 flex-1">
          {openWindows.map((win) => {
            const focused = activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onSelectWindow(win.id)}
                className={`h-[28px] px-2 flex items-center gap-1.5 text-left min-w-[100px] max-w-[175px] shrink-0 text-[11px] font-medium truncate ${
                  focused
                    ? "win-btn-pressed font-semibold border border-dotted border-[#2b241d]"
                    : "win-btn"
                }`}
              >
                <PixelIcon type={iconMap[win.id]} size={14} className="shrink-0" />
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: System Tray */}
      <div className="win-sunken-soft h-[30px] px-2 flex items-center gap-2 shrink-0 text-[11px] font-mono-retro">
        <button
          type="button"
          title={soundMuted ? "Unmute retro sounds" : "Mute retro sounds"}
          onClick={onToggleSound}
          className="hover:opacity-75 transition-opacity text-xs"
          aria-label="Toggle retro sound"
        >
          {soundMuted ? "🔇" : "🔊"}
        </button>
        <button
          type="button"
          title={crtEnabled ? "Disable CRT scanlines" : "Enable CRT scanlines"}
          onClick={onToggleCrt}
          className={`hidden sm:inline-flex items-center px-1 text-[10px] border ${
            crtEnabled
              ? "border-[#1442b8] bg-[#1442b8] text-[#fffdf8]"
              : "border-[#9e9383] text-[#665c4f]"
          }`}
        >
          CRT
        </button>
        <button
          type="button"
          title="Launch Screensaver"
          onClick={onOpenScreensaver}
          className="hidden sm:inline-block hover:opacity-75 text-xs"
          aria-label="Launch Screensaver"
        >
          ✨
        </button>
        <button
          type="button"
          onClick={handleClockClick}
          title="San Francisco Time (PST) — psst: click 5x"
          className="font-mono-retro text-[11px] font-medium text-[#221c16] pl-1 border-l border-[#c4baab]"
        >
          {clock} SF
        </button>
      </div>
    </footer>
  );
}

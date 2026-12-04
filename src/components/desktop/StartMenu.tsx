"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import type { AppId } from "@/lib/windowTypes";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface StartMenuProps {
  onOpenApp: (id: AppId) => void;
  onTriggerScreensaver: () => void;
  onRestart: () => void;
  onShutdown: () => void;
  onClose: () => void;
}

const START_APPS: Array<{
  id: AppId;
  label: string;
  sub: string;
  icon: Parameters<typeof PixelIcon>[0]["type"];
}> = [
  { id: "my-computer", label: "My Computer", sub: "About Armaan & quick launch", icon: "computer" },
  { id: "work", label: "WORK.EXE", sub: "YouTube Trust & Safety + Google PM", icon: "work" },
  { id: "projects", label: "Projects", sub: "Real builds & public GitHub repos", icon: "folder" },
  { id: "ai-lab", label: "AI Lab", sub: "On-device prototypes & vibe coding", icon: "ai-lab" },
  { id: "workshop", label: "The Workshop", sub: "Pottery, fitness comeback & making", icon: "workshop" },
  { id: "ie-browser", label: "Internet Explorer", sub: "LinkedIn, X, Threads, IG & GitHub", icon: "ie" },
  { id: "notepad", label: "Notepad", sub: "Essays, drafts & visitor scratchpad", icon: "notepad" },
  { id: "terminal", label: "MS-DOS Prompt", sub: "Interactive C:\\ARMAAN> terminal", icon: "terminal" },
  { id: "display", label: "Display & Wallpaper", sub: "Switch themes or test your own photo", icon: "display" },
  { id: "contact", label: "Contact", sub: "Book time or send a quick note", icon: "contact" },
];

export function StartMenu({
  onOpenApp,
  onTriggerScreensaver,
  onRestart,
  onShutdown,
  onClose,
}: StartMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.14 }}
      className="win-window-frame fixed bottom-[60px] left-2.5 z-[950] w-[400px] max-w-[calc(100vw-20px)] flex overflow-hidden p-1"
    >
      {/* Classic Vertical OS Spine */}
      <div className="w-10 bg-gradient-to-t from-[#113cb0] via-[#1b4cc9] to-[#4c392a] flex items-end justify-center pb-4 shrink-0">
        <span
          className="font-pixel text-[13px] tracking-[0.2em] text-[#fffefb] whitespace-nowrap"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          ARMAAN <span className="text-[#c5ff4a]">98</span>
        </span>
      </div>

      {/* Menu Body */}
      <div className="flex-1 flex flex-col bg-[#e6dfd2] min-w-0">
        {/* Identity Context Header */}
        <div className="p-4 bg-[#f3ede2] border-b-2 border-[#c9bfb0]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-pixel text-[14px] text-[#113cb0] leading-tight">
                {PROFILE.name}
              </div>
              <div className="font-mono-retro text-[12px] text-[#5c5246] mt-1">
                {PROFILE.role}
              </div>
            </div>
            <span className="font-pixel text-[10px] px-2 py-0.5 bg-[#113cb0] text-[#c5ff4a] shrink-0">
              SF
            </span>
          </div>
          <p className="text-[13.5px] text-[#2f2821] leading-relaxed mt-2.5">
            {PROFILE.startMenuBlurb}
          </p>
          <div className="mt-3 flex gap-2">
            <a
              href={PROFILE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="win-btn-primary px-3 py-1.5 text-[12.5px] font-semibold"
            >
              📅 Book Time ↗
            </a>
            <button
              type="button"
              onClick={() => {
                onOpenApp("my-computer");
                onClose();
              }}
              className="win-btn px-3 py-1.5 text-[12.5px] font-semibold"
            >
              Full Bio →
            </button>
          </div>
        </div>

        {/* Programs List */}
        <div className="py-1.5 max-h-[46vh] overflow-y-auto win-scroll">
          {START_APPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onOpenApp(item.id);
                onClose();
              }}
              className="w-full px-3.5 py-2 flex items-center gap-3 text-left hover:bg-[#1545c2] hover:text-[#fffefb] group transition-colors"
            >
              <PixelIcon type={item.icon} size={28} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-semibold leading-tight truncate">
                  {item.label}
                </div>
                <div className="text-[12px] text-[#5c5246] group-hover:text-[#d5e5ff] truncate mt-0.5">
                  {item.sub}
                </div>
              </div>
              <span className="text-xs opacity-60">▸</span>
            </button>
          ))}
        </div>

        {/* Bottom System Actions */}
        <div className="border-t-2 border-[#c9bfb0] bg-[#ddd5c6] p-2 grid grid-cols-3 gap-2 text-[12px] font-semibold">
          <button
            type="button"
            onClick={() => {
              onTriggerScreensaver();
              onClose();
            }}
            className="win-btn py-1.5 px-2 text-center"
          >
            ✨ Saver
          </button>
          <button
            type="button"
            onClick={() => {
              onRestart();
              onClose();
            }}
            className="win-btn py-1.5 px-2 text-center"
          >
            🔄 Reboot
          </button>
          <button
            type="button"
            onClick={() => {
              onShutdown();
              onClose();
            }}
            className="win-btn py-1.5 px-2 text-center"
          >
            ⏻ Shut Down
          </button>
        </div>
      </div>
    </motion.div>
  );
}

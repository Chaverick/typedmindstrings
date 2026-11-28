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
  { id: "my-computer", label: "My Computer", sub: "About Armaan", icon: "computer" },
  { id: "work", label: "WORK.EXE", sub: "PM & YouTube Trust & Safety", icon: "work" },
  { id: "projects", label: "Projects", sub: "Apps & builds", icon: "folder" },
  { id: "ai-lab", label: "AI Lab", sub: "Prototypes & vibe coding", icon: "ai-lab" },
  { id: "workshop", label: "The Workshop", sub: "Hands-on making", icon: "workshop" },
  { id: "ie-browser", label: "Internet Explorer", sub: "Socials & links", icon: "ie" },
  { id: "notepad", label: "Notepad", sub: "Mindstrings & notes", icon: "notepad" },
  { id: "terminal", label: "MS-DOS Prompt", sub: "C:\\ARMAAN>", icon: "terminal" },
  { id: "display", label: "Display & Wallpaper", sub: "Customize desktop", icon: "display" },
  { id: "contact", label: "Contact", sub: "Book time / say hi", icon: "contact" },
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
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.14 }}
      className="win-window-frame fixed bottom-[44px] left-1.5 z-[950] w-[320px] sm:w-[355px] max-w-[calc(100vw-12px)] flex overflow-hidden p-[3px]"
    >
      {/* Classic Vertical OS Spine */}
      <div className="w-8 bg-gradient-to-t from-[#1038a8] via-[#1b4cc9] to-[#4c392a] flex items-end justify-center pb-3 shrink-0">
        <span
          className="font-pixel text-[11px] tracking-[0.18em] text-[#fffdf8] whitespace-nowrap"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          ARMAAN <span className="text-[#c5ff4a]">98</span>
        </span>
      </div>

      {/* Menu Body */}
      <div className="flex-1 flex flex-col bg-[#e2dacd] min-w-0">
        {/* Identity Context Header (Armaan's request: Start button gives context on who he is) */}
        <div className="p-2.5 bg-[#ece5d8] border-b border-[#b7ad9d]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-pixel text-xs text-[#1038a8] leading-tight">
                {PROFILE.name}
              </div>
              <div className="font-mono-retro text-[10px] text-[#665c4f] mt-0.5">
                {PROFILE.role} · {PROFILE.location}
              </div>
            </div>
            <span className="font-pixel text-[9px] px-1.5 py-0.5 bg-[#1038a8] text-[#c5ff4a] shrink-0">
              SF
            </span>
          </div>
          <p className="text-[11px] text-[#3a322a] leading-snug mt-2">
            {PROFILE.startMenuBlurb}
          </p>
          <div className="mt-2 flex gap-1.5">
            <a
              href={PROFILE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="win-btn px-2 py-0.5 text-[10px] font-mono-retro font-semibold text-[#1038a8]"
            >
              📅 Book Time ↗
            </a>
            <button
              type="button"
              onClick={() => {
                onOpenApp("my-computer");
                onClose();
              }}
              className="win-btn px-2 py-0.5 text-[10px] font-mono-retro"
            >
              Read Full Bio
            </button>
          </div>
        </div>

        {/* Programs List */}
        <div className="py-1 max-h-[48vh] overflow-y-auto win-scroll">
          {START_APPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onOpenApp(item.id);
                onClose();
              }}
              className="w-full px-2.5 py-1.5 flex items-center gap-2.5 text-left hover:bg-[#1545c2] hover:text-[#fffdf8] group transition-colors"
            >
              <PixelIcon type={item.icon} size={24} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold leading-tight truncate">
                  {item.label}
                </div>
                <div className="text-[11px] text-[#5c5246] group-hover:text-[#d5e5ff] truncate">
                  {item.sub}
                </div>
              </div>
              <span className="text-[10px] opacity-60">▸</span>
            </button>
          ))}
        </div>

        {/* Bottom System Actions */}
        <div className="border-t border-[#b7ad9d] bg-[#dcd3c4] p-1.5 grid grid-cols-3 gap-1 text-[10px] font-mono-retro">
          <button
            type="button"
            onClick={() => {
              onTriggerScreensaver();
              onClose();
            }}
            className="win-btn py-1 px-1.5 text-center"
          >
            ✨ Saver
          </button>
          <button
            type="button"
            onClick={() => {
              onRestart();
              onClose();
            }}
            className="win-btn py-1 px-1.5 text-center"
          >
            🔄 Reboot
          </button>
          <button
            type="button"
            onClick={() => {
              onShutdown();
              onClose();
            }}
            className="win-btn py-1 px-1.5 text-center"
          >
            ⏻ Shut Down
          </button>
        </div>
      </div>
    </motion.div>
  );
}

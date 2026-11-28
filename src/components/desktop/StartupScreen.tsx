"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface StartupScreenProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  "MINDSTRINGS BIOS v1.98 (SF Edition) — Energy Star Ally",
  "CPU: Curiosity Pentium II @ 450MHz · RAM: 256MB Coffee-Cooled",
  "Mounting C:\\ARMAAN\\YOUTUBE_TRUST_AND_SAFETY.SYS ... OK",
  "Mounting C:\\ARMAAN\\AI_LAB_PROTOTYPES.DRV ... OK",
  "Loading SHIP_SHIP_SHIP.EXE ... READY",
];

export function StartupScreen({ onComplete }: StartupScreenProps) {
  const [phase, setPhase] = useState<"bios" | "splash">("bios");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const biosTimer = setTimeout(() => setPhase("splash"), 850);
    return () => clearTimeout(biosTimer);
  }, []);

  useEffect(() => {
    if (phase !== "splash") return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 8;
      });
    }, 95);

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 1550);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
    };
  }, [phase, onComplete]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        onComplete();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onComplete}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#181410] text-[#ece5d8] p-6"
    >
      {phase === "bios" ? (
        <div className="w-full max-w-2xl font-mono-retro text-xs sm:text-sm space-y-2 text-[#d8cfbe]">
          <div className="flex items-center justify-between border-b border-[#3a3228] pb-2 mb-4">
            <span className="text-[#c5ff4a]">AWARD MODULAR BIOS v4.51PG</span>
            <span className="text-[#9e9383]">TYPEDMINDSTRINGS.COM</span>
          </div>
          {BOOT_LINES.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.11, duration: 0.15 }}
              className="leading-relaxed"
            >
              {line}
            </motion.p>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="win-window-frame w-full max-w-md p-6 text-[#221c16] text-center"
        >
          <div className="flex justify-center mb-3">
            <div className="win-sunken p-3 inline-flex items-center justify-center bg-[#fbf8f1]">
              <PixelIcon type="win-flag" size={44} />
            </div>
          </div>

          <p className="font-mono-retro text-[11px] uppercase tracking-[0.2em] text-[#665c4f] mb-1">
            Welcome to Armaan&apos;s Computer
          </p>
          <h2 className="font-pixel text-lg sm:text-xl text-[#1038a8] mb-1">
            {PROFILE.osName}
          </h2>
          <p className="font-mono-retro text-xs text-[#665c4f] mb-5">
            {PROFILE.osBuild}
          </p>

          {/* Segmented Win98 Progress Bar */}
          <div className="win-sunken h-6 p-[3px] flex items-center gap-[3px] overflow-hidden mb-3">
            {Array.from({ length: 16 }).map((_, idx) => {
              const filled = ((idx + 1) / 16) * 100 <= progress;
              return (
                <div
                  key={idx}
                  className={`h-full flex-1 transition-colors duration-75 ${
                    filled ? "bg-[#1442b8]" : "bg-transparent"
                  }`}
                />
              );
            })}
          </div>

          <p className="font-mono-retro text-[11px] text-[#665c4f]">
            Initializing desktop archive... (click anywhere to skip)
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

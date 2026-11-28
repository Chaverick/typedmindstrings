"use client";

import React from "react";
import { motion } from "framer-motion";
import type { RetroDialogState } from "@/lib/windowTypes";

export function RetroDialog({
  dialog,
  onClose,
}: {
  dialog: RetroDialogState;
  onClose: () => void;
}) {
  const badge =
    dialog.variant === "error"
      ? { bg: "#c9382b", text: "✕" }
      : dialog.variant === "warning"
      ? { bg: "#d99b26", text: "!" }
      : { bg: "#1442b8", text: "i" };

  return (
    <div className="fixed inset-0 z-[9800] flex items-center justify-center bg-black/25 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        className="win-window-frame w-full max-w-sm p-[3px]"
      >
        <div className="win-titlebar-active px-2 py-1 flex items-center justify-between">
          <span className="font-pixel text-[11px]">{dialog.title}</span>
          <button
            type="button"
            onClick={onClose}
            className="win-btn w-[18px] h-[17px] flex items-center justify-center text-xs font-bold"
          >
            ×
          </button>
        </div>
        <div className="p-4 bg-[#e2dacd]">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-pixel text-base text-[#fffdf8] border-2 border-[#221c16]"
              style={{ backgroundColor: badge.bg }}
            >
              {badge.text}
            </div>
            <div className="text-xs leading-relaxed text-[#221c16]">
              <p className="font-semibold mb-1">{dialog.message}</p>
              {dialog.detail && (
                <p className="text-[#5c5246] font-mono-retro text-[11px]">{dialog.detail}</p>
              )}
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="win-btn px-5 py-1 text-xs font-pixel"
            >
              OK
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function BsodOverlay({ onDismiss }: { onDismiss: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onDismiss}
      className="fixed inset-0 z-[9998] bg-[#0c2ea8] text-[#fffdf8] flex items-center justify-center p-6 font-mono-retro"
    >
      <div className="max-w-xl w-full space-y-5 text-sm sm:text-base">
        <div className="inline-block bg-[#e2dacd] text-[#0c2ea8] px-3 py-0.5 font-pixel text-xs">
          TYPEDMINDSTRINGS 98
        </div>
        <p>
          A totally non-fatal exception 0E has occurred at 0028:C0FFEE98 in VXD
          YOUTUBE_SPAM_SHIELD(01). Too much curiosity detected on Armaan&apos;s computer.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#d6e4ff]">
          <li>Don&apos;t panic — your browser is completely fine.</li>
          <li>You found a hidden Easter egg!</li>
          <li>Click anywhere or press any key to return to the desktop.</li>
        </ul>
        <p className="pt-2 text-center animate-pulse text-[#c5ff4a]">
          Press any key or click anywhere to continue _
        </p>
      </div>
    </motion.div>
  );
}

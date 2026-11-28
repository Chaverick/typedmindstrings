"use client";

import React, { useEffect, useState } from "react";
import { NOTES } from "@/data/notes";

const SCRATCH_STORAGE_KEY = "typedmindstrings_scratchpad_v1";

export function NotepadWindow() {
  const [activeId, setActiveId] = useState(NOTES[0].id);
  const [scratchText, setScratchText] = useState(
    NOTES.find((n) => n.id === "scratchpad")?.content ?? ""
  );
  const [savedPing, setSavedPing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SCRATCH_STORAGE_KEY);
      if (saved) setScratchText(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const current = NOTES.find((n) => n.id === activeId) ?? NOTES[0];
  const isScratch = current.id === "scratchpad";
  const displayedText = isScratch ? scratchText : current.content;

  const handleScratchChange = (val: string) => {
    setScratchText(val);
    try {
      localStorage.setItem(SCRATCH_STORAGE_KEY, val);
      setSavedPing(true);
      setTimeout(() => setSavedPing(false), 900);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0 gap-1.5">
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[195px_1fr] gap-1.5">
        {/* File List Sidebar */}
        <div className="win-sunken bg-[#fbf8f1] p-1.5 overflow-y-auto win-scroll space-y-1">
          <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#665c4f] px-1.5 py-1">
            C:\ARMAAN\NOTES
          </div>
          {NOTES.map((note) => {
            const active = note.id === current.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveId(note.id)}
                className={`w-full text-left px-2 py-1.5 transition-colors ${
                  active
                    ? "bg-[#1545c2] text-[#fffdf8]"
                    : "hover:bg-[#ece5d8] text-[#221c16]"
                }`}
              >
                <div className="font-mono-retro text-[11px] font-semibold truncate">
                  {note.fileName}
                </div>
                <div
                  className={`text-[10px] truncate ${
                    active ? "text-[#d5e5ff]" : "text-[#665c4f]"
                  }`}
                >
                  {note.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Notepad Paper Area */}
        <div className="win-sunken bg-[#fffdf8] flex flex-col min-h-0">
          <div className="px-3 py-1.5 border-b border-[#e2dacd] bg-[#f4eee2] flex items-center justify-between gap-2">
            <div>
              <span className="font-mono-retro text-xs font-semibold text-[#221c16]">
                {current.title}
              </span>
              <span className="ml-2 font-mono-retro text-[10px] text-[#665c4f]">
                ({current.date})
              </span>
            </div>
            {isScratch && (
              <span className="font-mono-retro text-[10px] text-[#1e6e36]">
                {savedPing ? "Saved ✓" : "Editable"}
              </span>
            )}
          </div>

          {isScratch ? (
            <textarea
              value={scratchText}
              onChange={(e) => handleScratchChange(e.target.value)}
              aria-label="Visitor Scratchpad"
              className="flex-1 w-full p-3.5 bg-[#fffdf8] font-mono-retro text-xs sm:text-[13px] leading-relaxed text-[#221c16] resize-none outline-none win-scroll"
            />
          ) : (
            <div className="flex-1 overflow-y-auto win-scroll p-3.5 font-mono-retro text-xs sm:text-[13px] leading-relaxed text-[#221c16] whitespace-pre-wrap selectable-text">
              {displayedText}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

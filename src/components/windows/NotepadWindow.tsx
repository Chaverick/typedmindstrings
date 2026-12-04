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
    <div className="flex flex-col h-full min-h-0 gap-2">
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[245px_1fr] gap-2.5">
        {/* File List Sidebar */}
        <div className="win-sunken bg-[#fdfbf6] p-2.5 overflow-y-auto win-scroll space-y-2">
          <div className="font-mono-retro text-[11.5px] font-bold uppercase tracking-wider text-[#5c5246] px-1.5 py-1">
            C:\ARMAAN\NOTES
          </div>
          {NOTES.map((note) => {
            const active = note.id === current.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveId(note.id)}
                className={`w-full text-left p-3 transition-all ${
                  active ? "win-btn-primary" : "win-btn text-[#1e1812]"
                }`}
              >
                <div className="font-mono-retro text-[12px] font-bold truncate">
                  {note.fileName}
                </div>
                <div
                  className={`text-[13px] truncate mt-0.5 ${
                    active ? "text-[#d5e5ff]" : "text-[#5c5246]"
                  }`}
                >
                  {note.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Notepad Paper Area */}
        <div className="win-sunken bg-[#fffefb] flex flex-col min-h-0">
          <div className="px-4 py-3 border-b-2 border-[#e6dfd2] bg-[#f4eee2] flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[15px] font-bold text-[#1e1812]">{current.title}</span>
              <span className="ml-2.5 font-mono-retro text-[12px] text-[#5c5246]">
                ({current.date})
              </span>
            </div>
            {isScratch && (
              <span className="font-mono-retro text-[12px] font-semibold text-[#186830]">
                {savedPing ? "Saved ✓" : "Live Editable"}
              </span>
            )}
          </div>

          {isScratch ? (
            <textarea
              value={scratchText}
              onChange={(e) => handleScratchChange(e.target.value)}
              aria-label="Visitor Scratchpad"
              className="flex-1 w-full p-5 bg-[#fffefb] font-mono-retro text-[14.5px] leading-[1.7] text-[#1e1812] resize-none outline-none win-scroll"
            />
          ) : (
            <div className="flex-1 overflow-y-auto win-scroll p-5 font-mono-retro text-[14.5px] leading-[1.75] text-[#1e1812] whitespace-pre-wrap selectable-text">
              {displayedText}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

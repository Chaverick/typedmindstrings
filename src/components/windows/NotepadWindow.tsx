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
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-3">
        {/* File List Sidebar */}
        <div className="win-sunken bg-[#fffefb] p-3.5 overflow-y-auto win-scroll space-y-2.5">
          <div className="text-[12px] font-bold uppercase tracking-wider text-[#52493f] px-1">
            C:\ARMAAN\NOTES
          </div>
          {NOTES.map((note) => {
            const active = note.id === current.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveId(note.id)}
                className={`w-full text-left p-3.5 transition-all ${
                  active ? "win-btn-primary" : "win-btn text-[#171310]"
                }`}
              >
                <div className="text-[15px] font-bold leading-snug">{note.title}</div>
                <div
                  className={`font-mono-retro text-[12px] truncate mt-1 ${
                    active ? "text-[#d5e5ff]" : "text-[#52493f]"
                  }`}
                >
                  {note.fileName}
                </div>
              </button>
            );
          })}
        </div>

        {/* Paper Reading / Editing Area */}
        <div className="win-sunken bg-[#fffefb] flex flex-col min-h-0">
          <div className="px-6 py-4 border-b border-[#e5ded2] bg-[#f8f4ec] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-[#171310]">{current.title}</h2>
              <span className="font-mono-retro text-[12.5px] text-[#52493f]">
                {current.fileName} · {current.date}
              </span>
            </div>
            {isScratch && (
              <span className="font-mono-retro text-[13px] font-bold text-[#166534]">
                {savedPing ? "Saved ✓" : "Live Editable"}
              </span>
            )}
          </div>

          {isScratch ? (
            <textarea
              value={scratchText}
              onChange={(e) => handleScratchChange(e.target.value)}
              aria-label="Visitor Scratchpad"
              className="flex-1 w-full p-6 sm:p-8 bg-[#fffefb] font-mono-retro text-[16px] leading-[1.8] text-[#171310] resize-none outline-none win-scroll"
            />
          ) : (
            <div className="flex-1 overflow-y-auto win-scroll p-6 sm:p-8 text-[16.5px] leading-[1.85] text-[#1e1812] whitespace-pre-wrap selectable-text max-w-3xl">
              {displayedText}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { WORKSHOP_ENTRIES } from "@/data/projects";

export function WorkshopWindow() {
  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll p-2 space-y-3 selectable-text">
      {/* Tactile Editorial Banner */}
      <div className="win-sunken bg-[#fbf8f1] p-3 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-3.5 items-center">
        <div className="border-2 border-[#7a7062] p-1 bg-[#ece5d8]">
          <img
            src="/images/workshop-craft.jpg"
            alt="Handmade ceramic bowls and mechanical sketches on wooden workbench"
            className="w-full h-36 object-cover block"
          />
        </div>
        <div className="space-y-1.5">
          <div className="font-mono-retro text-[10px] uppercase tracking-[0.18em] text-[#b85c38] font-bold">
            OFFLINE_ARCHIVE // MAKING WITH HANDS
          </div>
          <h2 className="font-pixel text-base text-[#221c16]">The Workshop</h2>
          <p className="text-xs leading-relaxed text-[#463d34]">
            Not everything worth building lives in a browser tab. This shelf is for tactile things
            — spinning clay, physical tinkering, and rebuilding my body after a back injury.
          </p>
        </div>
      </div>

      {/* Workshop Shelf Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {WORKSHOP_ENTRIES.map((entry) => (
          <article
            key={entry.id}
            className="win-sunken bg-[#fbf8f1] p-3.5 flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono-retro text-[10px] text-[#b85c38] font-semibold">
                  {entry.medium}
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#221c16]">{entry.title}</h3>
              <p className="text-xs leading-relaxed text-[#433a32]">{entry.story}</p>
            </div>
            <div className="border-t border-dashed border-[#c4baab] pt-2 font-mono-retro text-[10px] text-[#7a7062]">
              📌 {entry.note}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

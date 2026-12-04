"use client";

import React from "react";
import { WORKSHOP_ENTRIES } from "@/data/projects";

export function WorkshopWindow() {
  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll p-2 space-y-4 selectable-text">
      {/* Tactile Editorial Banner */}
      <div className="win-sunken bg-[#fdfbf6] p-5 grid grid-cols-1 sm:grid-cols-[240px_1fr] gap-5 items-center">
        <div className="border-2 border-[#7d7365] p-1.5 bg-[#f0eadf]">
          <img
            src="/images/workshop-craft.jpg"
            alt="Handmade ceramic bowls and mechanical sketches on wooden workbench"
            className="w-full h-44 object-cover block"
          />
        </div>
        <div className="space-y-2">
          <div className="font-mono-retro text-[12px] uppercase tracking-[0.18em] text-[#b85c38] font-bold">
            OFFLINE_ARCHIVE // MAKING WITH HANDS
          </div>
          <h2 className="font-pixel text-xl text-[#1e1812]">The Workshop</h2>
          <p className="text-[15px] leading-[1.65] text-[#433a30]">
            Not everything worth building lives in a browser tab. This shelf is for tactile things
            — spinning clay, physical tinkering, and rebuilding my body after a back injury.
          </p>
        </div>
      </div>

      {/* Workshop Shelf Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {WORKSHOP_ENTRIES.map((entry) => (
          <article
            key={entry.id}
            className="win-sunken bg-[#fdfbf6] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="font-mono-retro text-[12px] text-[#b85c38] font-bold">
                {entry.medium}
              </span>
              <h3 className="text-[16px] font-bold text-[#1e1812]">{entry.title}</h3>
              <p className="text-[14.5px] leading-[1.6] text-[#433a30]">{entry.story}</p>
            </div>
            <div className="border-t border-dashed border-[#c9bfb0] pt-2.5 font-mono-retro text-[12px] text-[#6d6255]">
              📌 {entry.note}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

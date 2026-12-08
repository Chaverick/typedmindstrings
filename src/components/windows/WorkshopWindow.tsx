"use client";

import React from "react";
import { WORKSHOP_ENTRIES } from "@/data/projects";

export function WorkshopWindow() {
  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fffefb] p-6 sm:p-8 selectable-text">
      <div className="max-w-5xl mx-auto space-y-6 w-full">
        {/* Editorial Hero */}
        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 items-center pb-6 border-b border-[#e5ded2]">
          <div className="border-2 border-[#1e1914] p-2 bg-[#f5f0e7] shadow-[5px_6px_0_rgba(23,19,16,0.14)]">
            <img
              src="/images/workshop-craft.jpg"
              alt="Handmade ceramic bowls and mechanical sketches on wooden workbench"
              className="w-full h-56 object-cover block"
            />
          </div>
          <div className="space-y-3">
            <div className="font-mono-retro text-[12.5px] uppercase tracking-[0.14em] text-[#b4532e] font-bold">
              OFFLINE ARCHIVE · MAKING WITH HANDS
            </div>
            <h2 className="text-3xl font-bold text-[#171310]">The Workshop</h2>
            <p className="text-[16.5px] leading-[1.7] text-[#3a322a]">
              Not everything worth building lives in a browser tab. This shelf is for tactile
              things — spinning clay on a wheel, physical tinkering, and rebuilding my body after a
              back injury.
            </p>
          </div>
        </div>

        {/* Shelf Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORKSHOP_ENTRIES.map((entry) => (
            <article
              key={entry.id}
              className="border-2 border-[#d3cabd] bg-[#faf7f0] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <span className="font-mono-retro text-[12px] text-[#b4532e] font-bold">
                  {entry.medium}
                </span>
                <h3 className="text-[19px] font-bold text-[#171310]">{entry.title}</h3>
                <p className="text-[15.5px] leading-[1.65] text-[#3a322a]">{entry.story}</p>
              </div>
              <div className="border-t border-dashed border-[#c9bfb0] pt-3 font-mono-retro text-[12px] text-[#5c5246]">
                📌 {entry.note}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

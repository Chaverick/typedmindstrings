"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/projects";
import { PixelIcon } from "@/components/ui/PixelIcons";

export function ProjectsWindow() {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "AI & Tools", "Web OS", "Browser Ext"];
  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const selected = visible.find((p) => p.id === selectedId) ?? visible[0] ?? PROJECTS[0];

  return (
    <div className="flex flex-col h-full min-h-0 gap-2.5">
      {/* Address & Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 px-0.5">
        <div className="win-sunken flex-1 min-w-[200px] px-3 py-1.5 font-mono-retro text-[13px] text-[#1e1812] truncate">
          C:\ARMAAN\PROJECTS\{selected.fileName}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-[13px] font-semibold ${
                filter === cat ? "win-btn-primary" : "win-btn"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Pane Explorer Body */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[270px_1fr] gap-2.5">
        {/* File List */}
        <div className="win-sunken bg-[#fdfbf6] p-2.5 overflow-y-auto win-scroll space-y-2">
          {visible.map((proj) => {
            const active = proj.id === selected.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedId(proj.id)}
                className={`w-full p-3 flex items-center gap-3 text-left transition-all ${
                  active
                    ? "win-btn-primary"
                    : "win-btn text-[#1e1812] hover:border-[#113cb0]"
                }`}
              >
                <PixelIcon
                  type={proj.category === "AI & Tools" ? "ai-lab" : "folder"}
                  size={30}
                  className="shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold truncate">{proj.title}</div>
                  <div
                    className={`font-mono-retro text-[11.5px] truncate mt-0.5 ${
                      active ? "text-[#d5e5ff]" : "text-[#5c5246]"
                    }`}
                  >
                    {proj.fileName} · {proj.year}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* File Inspector Preview */}
        <div className="win-sunken bg-[#fdfbf6] p-5 sm:p-6 overflow-y-auto win-scroll selectable-text flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-[#e6dfd2] pb-3.5">
              <div>
                <div className="font-mono-retro text-[12.5px] text-[#5c5246]">
                  {selected.fileName} · {selected.year}
                </div>
                <h2 className="font-pixel text-xl text-[#113cb0] mt-1">
                  {selected.title}
                </h2>
              </div>
              <span className="font-pixel text-[11px] px-2.5 py-1 bg-[#1e1812] text-[#c5ff4a]">
                {selected.status}
              </span>
            </div>

            <p className="text-[15.5px] leading-[1.65] text-[#29221b]">{selected.summary}</p>

            <div className="bg-[#f4eee2] border-l-4 border-[#b85c38] p-4">
              <div className="font-mono-retro text-[11.5px] uppercase tracking-wider text-[#b85c38] font-bold mb-1">
                Why I built it
              </div>
              <p className="text-[14.5px] text-[#3b332b] leading-relaxed">
                {selected.whyBuilt}
              </p>
            </div>

            <div>
              <div className="font-mono-retro text-[11.5px] uppercase tracking-wider text-[#5c5246] font-bold mb-2">
                Stack &amp; Ingredients
              </div>
              <div className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-retro text-[13px] font-medium px-3 py-1 bg-[#eae3d6] border border-[#9e9383] text-[#1e1812]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[#e6dfd2]">
            <span className="font-mono-retro text-[12px] text-[#5c5246]">
              Editable in src/data/projects.ts
            </span>
            {selected.repoUrl && (
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn-primary px-4 py-2 text-[14px] font-semibold"
              >
                View Repository on GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

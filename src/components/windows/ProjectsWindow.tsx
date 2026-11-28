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
    <div className="flex flex-col h-full min-h-0 gap-1.5">
      {/* Classic Explorer Address Bar */}
      <div className="flex items-center gap-2 px-1">
        <span className="font-mono-retro text-[11px] text-[#584f44] shrink-0">Address</span>
        <div className="win-sunken flex-1 px-2 py-0.5 font-mono-retro text-xs text-[#221c16] truncate">
          C:\ARMAAN\PROJECTS\{selected.fileName}
        </div>
        <div className="hidden sm:flex items-center gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-2 py-0.5 text-[11px] ${
                filter === cat ? "win-btn-pressed font-semibold text-[#1038a8]" : "win-btn"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Pane Explorer Body */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-1.5">
        {/* File List */}
        <div className="win-sunken bg-[#fbf8f1] p-2 overflow-y-auto win-scroll space-y-1">
          {visible.map((proj) => {
            const active = proj.id === selected.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedId(proj.id)}
                className={`w-full p-2 flex items-center gap-2.5 text-left transition-colors ${
                  active
                    ? "bg-[#1545c2] text-[#fffdf8]"
                    : "hover:bg-[#ece5d8] text-[#221c16]"
                }`}
              >
                <PixelIcon
                  type={proj.category === "AI & Tools" ? "ai-lab" : "folder"}
                  size={24}
                  className="shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-mono-retro text-[11px] font-semibold truncate">
                    {proj.fileName}
                  </div>
                  <div
                    className={`text-[11px] truncate ${
                      active ? "text-[#d5e5ff]" : "text-[#665c4f]"
                    }`}
                  >
                    {proj.title} ({proj.year})
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* File Inspector Preview */}
        <div className="win-sunken bg-[#fbf8f1] p-4 overflow-y-auto win-scroll selectable-text flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#e2dacd] pb-2.5">
              <div>
                <div className="font-mono-retro text-[11px] text-[#665c4f]">
                  {selected.fileName} · {selected.year}
                </div>
                <h2 className="font-pixel text-base text-[#1038a8] mt-0.5">
                  {selected.title}
                </h2>
              </div>
              <span className="font-pixel text-[10px] px-2 py-0.5 bg-[#221c16] text-[#c5ff4a]">
                {selected.status}
              </span>
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed text-[#2a241d]">
              {selected.summary}
            </p>

            <div className="bg-[#f3ede1] border-l-2 border-[#b85c38] p-2.5">
              <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#b85c38] font-semibold mb-1">
                Why I built it
              </div>
              <p className="text-xs text-[#3b332b] leading-relaxed">{selected.whyBuilt}</p>
            </div>

            <div>
              <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#665c4f] mb-1.5">
                Stack &amp; Ingredients
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-retro text-[11px] px-2 py-0.5 bg-[#e2dacd] border border-[#9e9383] text-[#221c16]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e2dacd]">
            <span className="font-mono-retro text-[10px] text-[#665c4f]">
              Editable in src/data/projects.ts
            </span>
            {selected.repoUrl && (
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn px-3 py-1.5 text-xs font-semibold text-[#1038a8]"
              >
                View on GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

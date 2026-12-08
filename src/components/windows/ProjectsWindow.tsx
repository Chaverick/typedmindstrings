"use client";

import React, { useState } from "react";
import { ORACLE_QA, PROJECTS } from "@/data/projects";
import { PixelIcon } from "@/components/ui/PixelIcons";

export function ProjectsWindow() {
  const [view, setView] = useState<"builds" | "oracle">("builds");
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [filter, setFilter] = useState<string>("All");
  const [activeQuestion, setActiveQuestion] = useState(ORACLE_QA[1].q);
  const [activeAnswer, setActiveAnswer] = useState(ORACLE_QA[1].a);

  const activeProjects = PROJECTS.filter((p) => !p.archived);
  const archivedProjects = PROJECTS.filter((p) => p.archived);

  const categories = [
    "All",
    "Live Apps",
    "AI & Vision",
    "Web & Tools",
    `Archive (${archivedProjects.length})`,
  ];
  const visible =
    filter === "All"
      ? activeProjects
      : filter === "Live Apps"
      ? activeProjects.filter((p) => p.status === "LIVE")
      : filter.startsWith("Archive")
      ? archivedProjects
      : activeProjects.filter((p) => p.category === filter);
  const selected = visible.find((p) => p.id === selectedId) ?? visible[0] ?? activeProjects[0];

  return (
    <div className="flex flex-col h-full min-h-0 gap-3">
      {/* Top View Switcher & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setView("builds")}
            className={`px-4 py-2 text-[14.5px] font-semibold ${
              view === "builds" ? "win-btn-primary" : "win-btn"
            }`}
          >
            Builds &amp; AI Lab ({activeProjects.length})
          </button>
          <button
            type="button"
            onClick={() => setView("oracle")}
            className={`px-4 py-2 text-[14.5px] font-semibold ${
              view === "oracle" ? "win-btn-primary" : "win-btn"
            }`}
          >
            Quick Q&amp;A
          </button>
        </div>

        {view === "builds" && (
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-[13.5px] font-semibold ${
                  filter === cat ? "win-btn-primary" : "win-btn"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {view === "builds" ? (
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-3">
          {/* Project List */}
          <div className="win-sunken bg-[#fffefb] p-3.5 overflow-y-auto win-scroll space-y-2.5">
            {visible.map((proj) => {
              const active = proj.id === selected.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedId(proj.id)}
                  className={`w-full p-3.5 flex items-center gap-3.5 text-left transition-all ${
                    active ? "win-btn-primary" : "win-btn text-[#171310]"
                  }`}
                >
                  <PixelIcon
                    type={proj.category === "AI & Vision" ? "ai-lab" : "folder"}
                    size={34}
                    className="shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15.5px] font-bold truncate">{proj.title}</span>
                      {proj.status === "LIVE" && (
                        <span
                          className={`text-[10.5px] font-mono-retro font-bold px-1.5 py-0.5 shrink-0 ${
                            active
                              ? "bg-[#c5ff4a] text-[#171310]"
                              : "bg-[#166534] text-[#ffffff]"
                          }`}
                        >
                          LIVE
                        </span>
                      )}
                    </div>
                    <div
                      className={`font-mono-retro text-[12px] truncate mt-0.5 ${
                        active ? "text-[#d5e5ff]" : "text-[#52493f]"
                      }`}
                    >
                      {proj.fileName} · {proj.year}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Project Detail Canvas */}
          <div className="win-sunken bg-[#fffefb] p-6 sm:p-8 overflow-y-auto win-scroll selectable-text flex flex-col justify-between gap-6">
            <div className="space-y-5 max-w-2xl">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e5ded2] pb-4">
                <div>
                  <div className="font-mono-retro text-[13px] text-[#52493f]">
                    {selected.fileName} · {selected.year}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#171310] mt-1">
                    {selected.title}
                  </h2>
                </div>
                <span
                  className={`font-pixel text-[11px] px-3 py-1 ${
                    selected.status === "LIVE"
                      ? "bg-[#166534] text-[#ffffff]"
                      : "bg-[#171310] text-[#c5ff4a]"
                  }`}
                >
                  {selected.status}
                </span>
              </div>

              <p className="text-[17px] leading-[1.7] text-[#241e19]">{selected.summary}</p>

              {selected.highlights.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-[12.5px] uppercase tracking-wider text-[#52493f] font-bold">
                    What It Helps You Do
                  </div>
                  <ul className="space-y-2">
                    {selected.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-[15.5px] leading-relaxed text-[#241e19] flex items-start gap-2.5"
                      >
                        <span className="text-[#103bb5] font-bold mt-0.5">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-[#f5f0e7] border-l-4 border-[#b4532e] p-4 space-y-1">
                <div className="text-[12.5px] uppercase tracking-wider text-[#b4532e] font-bold">
                  Why I built it
                </div>
                <p className="text-[15.5px] text-[#2f2821] leading-relaxed">
                  {selected.whyBuilt}
                </p>
              </div>

              <div>
                <div className="text-[12.5px] uppercase tracking-wider text-[#52493f] font-bold mb-2.5">
                  Built With
                </div>
                <div className="flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-retro text-[13.5px] font-medium px-3.5 py-1 bg-[#ebe5da] text-[#171310]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#e5ded2]">
              <div className="flex flex-wrap items-center gap-3">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win-btn-primary px-5 py-2.5 text-[15px] font-semibold"
                  >
                    🚀 Open Live App ↗
                  </a>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      selected.liveUrl ? "win-btn" : "win-btn-primary"
                    } px-5 py-2.5 text-[15px] font-semibold`}
                  >
                    View on GitHub ↗
                  </a>
                )}
              </div>
              <span className="font-mono-retro text-[12px] text-[#52493f]">
                {visible.length} shown
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fffefb] p-6 sm:p-8 selectable-text">
          <div className="max-w-3xl mx-auto space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#171310]">
                Ask Armaan (Quick Q&amp;A)
              </h2>
              <p className="text-[16px] text-[#52493f] mt-1">
                Pick a question to read a quick answer about how I build and think.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {ORACLE_QA.map((item) => (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => {
                    setActiveQuestion(item.q);
                    setActiveAnswer(item.a);
                  }}
                  className={`px-4 py-2.5 text-[15px] font-semibold text-left ${
                    activeQuestion === item.q ? "win-btn-primary" : "win-btn"
                  }`}
                >
                  {item.q}
                </button>
              ))}
            </div>

            <div className="bg-[#1b1815] text-[#c5ff4a] p-6 font-mono-retro text-[16px] leading-relaxed border-2 border-[#1e1914]">
              <div className="text-[#a89f91] text-[13px] mb-2.5">&gt; {activeQuestion}</div>
              <div>{activeAnswer}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

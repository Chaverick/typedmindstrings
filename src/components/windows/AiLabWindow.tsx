"use client";

import React, { useState } from "react";
import { AI_EXPERIMENTS } from "@/data/projects";

const ORACLE_QA = [
  {
    q: "Why build a Windows 98 website in 2026?",
    a: "Because the early internet felt personal and weird in the best way. Opening someone's website should feel like poking around their desk, not reading a PDF resume.",
  },
  {
    q: "What excites you most about AI right now?",
    a: "Local, calm, personal tools — like on-device awareness (Still Rhythm & Still PWA) and silent speech interfaces (Sub-vocalization) — plus shipping real full-stack utilities like Corridor Flights in days instead of quarters.",
  },
  {
    q: "What's your motto when building?",
    a: "Ship, Ship, Ship! If you wait until a personal site or prototype feels 'ready', it dies in a private folder forever.",
  },
  {
    q: "What do you do away from screens?",
    a: "San Francisco walks, trying not to destroy bowls on a pottery wheel, and slowly rebuilding strength after a back injury.",
  },
];

export function AiLabWindow() {
  const [activeAnswer, setActiveAnswer] = useState<string>(ORACLE_QA[1].a);
  const [activeQuestion, setActiveQuestion] = useState<string>(ORACLE_QA[1].q);

  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fffefb] p-6 sm:p-8 selectable-text">
      <div className="max-w-5xl mx-auto space-y-6 w-full">
        {/* Lab Header */}
        <div className="bg-[#1b1815] text-[#f5f0e7] p-6 border-2 border-[#1e1914]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-block w-3 h-3 rounded-full bg-[#c5ff4a] animate-pulse" />
              <span className="font-pixel text-[13px] text-[#c5ff4a]">
                AI LAB // PERSONAL R&amp;D SANDBOX
              </span>
            </div>
            <span className="font-mono-retro text-[12px] text-[#1fc7ff] border border-[#1fc7ff]/50 px-2.5 py-0.5">
              ON-DEVICE · VIBE CODING · LIVE SHIPS
            </span>
          </div>
          <p className="text-[16px] text-[#e5ded2] leading-relaxed max-w-3xl">
            Where Armaan tests AI &amp; product ideas by shipping them — from 100% local MediaPipe
            vision companions to full-stack Cloudflare Worker travel tools.
          </p>
        </div>

        {/* Experiments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AI_EXPERIMENTS.map((exp) => (
            <div
              key={exp.id}
              className="border-2 border-[#d3cabd] bg-[#faf7f0] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-retro text-[12.5px] font-bold text-[#103bb5]">
                    {exp.code}
                  </span>
                  <span
                    className={`font-pixel text-[10px] px-2.5 py-0.5 ${
                      exp.status === "LIVE"
                        ? "bg-[#166534] text-[#ffffff]"
                        : exp.status === "R&D"
                        ? "bg-[#b4532e] text-[#ffffff]"
                        : "bg-[#103bb5] text-[#c5ff4a]"
                    }`}
                  >
                    {exp.status}
                  </span>
                </div>
                <h3 className="text-[18px] font-bold text-[#171310] leading-snug">
                  {exp.title}
                </h3>
                <p className="text-[15px] text-[#3a322a] leading-relaxed">{exp.summary}</p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-retro text-[12px] px-2.5 py-0.5 bg-[#ebe5da] text-[#3a322a]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.liveUrl && (
                    <a
                      href={exp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="win-btn-primary flex-1 text-center py-2 px-3 text-[14px] font-semibold"
                    >
                      Open Live ↗
                    </a>
                  )}
                  {exp.repoUrl && (
                    <a
                      href={exp.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="win-btn flex-1 text-center py-2 px-3 text-[14px] font-bold text-[#103bb5]"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Mindstring Oracle */}
        <div className="border-2 border-[#d3cabd] bg-[#f5f0e7] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] font-bold text-[#171310]">
              Mindstring Oracle — Click a Question
            </h3>
            <span className="font-mono-retro text-[12.5px] text-[#52493f]">Interactive Q&amp;A</span>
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
                className={`px-4 py-2 text-[14.5px] font-semibold text-left ${
                  activeQuestion === item.q ? "win-btn-primary" : "win-btn"
                }`}
              >
                {item.q}
              </button>
            ))}
          </div>

          <div className="bg-[#1b1815] text-[#c5ff4a] p-5 font-mono-retro text-[15.5px] leading-relaxed border-2 border-[#1e1914]">
            <div className="text-[#a89f91] text-[13px] mb-2">&gt; {activeQuestion}</div>
            <div>{activeAnswer}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

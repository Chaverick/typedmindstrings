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
    a: "Local, calm, personal tools — like on-device awareness (Still Rhythm) and silent speech interfaces (Sub-vocalization) — plus the superpower of turning rough PM sketches into real working software in an afternoon.",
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
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll space-y-3 p-1 selectable-text">
      {/* Retro-Futuristic Lab Telemetry Header (Warm Charcoal + Acid Lime, NOT generic cyberpunk) */}
      <div className="bg-[#1e1b17] text-[#ece5d8] p-3.5 border-2 border-[#2b241d] relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#c5ff4a] animate-pulse" />
            <span className="font-pixel text-xs text-[#c5ff4a]">
              AI_LAB // PERSONAL R&amp;D SANDBOX
            </span>
          </div>
          <span className="font-mono-retro text-[10px] text-[#1fc7ff] border border-[#1fc7ff]/40 px-1.5 py-0.5">
            ON-DEVICE · VIBE CODING · PROTOTYPES
          </span>
        </div>
        <p className="text-xs text-[#d6cebf] leading-relaxed">
          Where Armaan tests half-crazy AI ideas by building them — from silent camera lip-reading
          explorations to calm 100% on-device companions.
        </p>
      </div>

      {/* Active Experiments Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {AI_EXPERIMENTS.map((exp) => (
          <div
            key={exp.id}
            className="win-sunken bg-[#fbf8f1] p-3 flex flex-col justify-between gap-2.5"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono-retro text-[10px] font-bold text-[#1038a8]">
                  {exp.code}
                </span>
                <span
                  className={`font-pixel text-[9px] px-1.5 py-0.5 ${
                    exp.status === "RUNNING"
                      ? "bg-[#1e6e36] text-[#fffdf8]"
                      : exp.status === "R&D"
                      ? "bg-[#b85c38] text-[#fffdf8]"
                      : "bg-[#1038a8] text-[#c5ff4a]"
                  }`}
                >
                  {exp.status}
                </span>
              </div>
              <h3 className="text-xs font-bold text-[#221c16] leading-snug">{exp.title}</h3>
              <p className="text-[11px] text-[#4d443b] leading-relaxed">{exp.summary}</p>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap gap-1">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-retro text-[10px] px-1.5 py-[1px] bg-[#e9e2d5] text-[#4d443b]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              {exp.repoUrl && (
                <a
                  href={exp.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-btn block text-center py-1 text-[11px] font-mono-retro text-[#1038a8]"
                >
                  Inspect Repo ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Mindstring Oracle Mini-Toy */}
      <div className="win-raised p-3 bg-[#ece5d8] space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-pixel text-[11px] text-[#221c16]">
            MINDSTRING_ORACLE.EXE — ASK A QUICK QUESTION
          </span>
          <span className="font-mono-retro text-[10px] text-[#665c4f]">Local Q&amp;A</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ORACLE_QA.map((item) => (
            <button
              key={item.q}
              type="button"
              onClick={() => {
                setActiveQuestion(item.q);
                setActiveAnswer(item.a);
              }}
              className={`px-2.5 py-1 text-[11px] text-left ${
                activeQuestion === item.q
                  ? "win-btn-pressed font-semibold text-[#1038a8]"
                  : "win-btn"
              }`}
            >
              {item.q}
            </button>
          ))}
        </div>

        <div className="win-sunken bg-[#1e1b17] text-[#c5ff4a] p-3 font-mono-retro text-xs leading-relaxed">
          <div className="text-[#9e9383] text-[10px] mb-1">&gt; {activeQuestion}</div>
          <div>{activeAnswer}</div>
        </div>
      </div>
    </div>
  );
}

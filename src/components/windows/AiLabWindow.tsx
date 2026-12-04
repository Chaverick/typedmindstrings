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
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll space-y-4 p-2 selectable-text">
      {/* Lab Telemetry Header */}
      <div className="bg-[#1e1b17] text-[#ece5d8] p-5 border-2 border-[#29221b]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-3 h-3 rounded-full bg-[#c5ff4a] animate-pulse" />
            <span className="font-pixel text-[14px] text-[#c5ff4a]">
              AI_LAB // PERSONAL R&amp;D SANDBOX
            </span>
          </div>
          <span className="font-mono-retro text-[12px] text-[#1fc7ff] border border-[#1fc7ff]/50 px-2.5 py-0.5">
            ON-DEVICE · VIBE CODING · PROTOTYPES
          </span>
        </div>
        <p className="text-[15px] text-[#ded6c8] leading-relaxed">
          Where Armaan tests half-crazy AI ideas by building them — from silent camera lip-reading
          explorations to calm 100% on-device companions.
        </p>
      </div>

      {/* Active Experiments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {AI_EXPERIMENTS.map((exp) => (
          <div
            key={exp.id}
            className="win-sunken bg-[#fdfbf6] p-4 flex flex-col justify-between gap-3.5"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-retro text-[12px] font-bold text-[#113cb0]">
                  {exp.code}
                </span>
                <span
                  className={`font-pixel text-[10px] px-2 py-0.5 ${
                    exp.status === "RUNNING"
                      ? "bg-[#1e6e36] text-[#fffefb]"
                      : exp.status === "R&D"
                      ? "bg-[#b85c38] text-[#fffefb]"
                      : "bg-[#113cb0] text-[#c5ff4a]"
                  }`}
                >
                  {exp.status}
                </span>
              </div>
              <h3 className="text-[15.5px] font-bold text-[#1e1812] leading-snug">
                {exp.title}
              </h3>
              <p className="text-[14px] text-[#4c4339] leading-relaxed">{exp.summary}</p>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-retro text-[11.5px] px-2 py-0.5 bg-[#eae3d6] text-[#433a30]"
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
                  className="win-btn block text-center py-2 text-[13px] font-semibold text-[#113cb0]"
                >
                  Inspect Repo on GitHub ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Mindstring Oracle */}
      <div className="win-sunken p-4 sm:p-5 bg-[#f4eee2] space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-pixel text-[13px] text-[#1e1812]">
            MINDSTRING_ORACLE.EXE — CLICK A QUESTION
          </span>
          <span className="font-mono-retro text-[12px] text-[#5c5246]">Interactive Q&amp;A</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {ORACLE_QA.map((item) => (
            <button
              key={item.q}
              type="button"
              onClick={() => {
                setActiveQuestion(item.q);
                setActiveAnswer(item.a);
              }}
              className={`px-3.5 py-2 text-[13.5px] font-semibold text-left ${
                activeQuestion === item.q ? "win-btn-primary" : "win-btn"
              }`}
            >
              {item.q}
            </button>
          ))}
        </div>

        <div className="bg-[#1e1b17] text-[#c5ff4a] p-4 font-mono-retro text-[14.5px] leading-relaxed border-2 border-[#29221b]">
          <div className="text-[#9e9383] text-[12px] mb-1.5">&gt; {activeQuestion}</div>
          <div>{activeAnswer}</div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { PM_PRINCIPLES, WORK_CHAPTERS } from "@/data/work";
import { PROFILE } from "@/data/profile";

const SPAM_SAMPLES = [
  {
    text: "Great breakdown on the editing workflow! What mic are you using at 4:12?",
    isSpam: false,
    verdict: "LEGIT COMMUNITY COMMENT — Let real creator-fan conversations thrive.",
  },
  {
    text: "W0W I MADE $4,900/DAY!! CLICK MY PR0FILE LINK N0W -> bit.ly/totally-real",
    isSpam: true,
    verdict: "BLOCKED BY SPAM_SHIELD — Classic scam lure targeting creator comment threads.",
  },
  {
    text: "First! Also check out my channel where I re-uploaded this exact video 20 times",
    isSpam: true,
    verdict: "FLAGGED — Low-quality spam / impersonation pattern detected.",
  },
];

export function WorkWindow() {
  const [tab, setTab] = useState<"journey" | "principles" | "simulator">("journey");
  const [selectedChapter, setSelectedChapter] = useState(WORK_CHAPTERS[0].id);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [guessResult, setGuessResult] = useState<string | null>(null);

  const chapter = WORK_CHAPTERS.find((c) => c.id === selectedChapter) ?? WORK_CHAPTERS[0];
  const sample = SPAM_SAMPLES[sampleIdx];

  const handleVote = (voteSpam: boolean) => {
    const correct = voteSpam === sample.isSpam;
    setGuessResult(
      `${correct ? "✓ Spot on!" : "× Tricky edge case!"} ${sample.verdict}`
    );
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header Banner */}
      <div className="bg-[#182238] text-[#fbf8f1] px-3 py-2.5 flex items-center justify-between gap-2 mb-1.5 border border-[#2b241d]">
        <div>
          <div className="font-pixel text-xs text-[#c5ff4a]">WORK.EXE — CAREER ARCHIVE</div>
          <div className="font-mono-retro text-[11px] text-[#c7d6f5] mt-0.5">
            Product Management · Trust &amp; Safety · YouTube Communities
          </div>
        </div>
        <a
          href="https://www.linkedin.com/in/armaanshahanshah/"
          target="_blank"
          rel="noopener noreferrer"
          className="win-btn px-2.5 py-1 text-[11px] font-mono-retro shrink-0"
        >
          LinkedIn ↗
        </a>
      </div>

      {/* Tabs */}
      <div className="flex items-end gap-1 px-1">
        {(
          [
            { id: "journey", label: "Journey Log" },
            { id: "principles", label: "PM Operating System" },
            { id: "simulator", label: "Spam Shield Mini-Toy" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1 text-xs font-medium border-t-2 border-x-2 ${
              tab === t.id
                ? "bg-[#ece5d8] border-t-[#fffdf8] border-l-[#fffdf8] border-r-[#2b241d] -mb-[1px] z-10 font-semibold text-[#1038a8]"
                : "bg-[#d5ccbe] border-t-[#f4efe6] border-l-[#f4efe6] border-r-[#7a7062] text-[#4b433a]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto win-scroll win-raised bg-[#ece5d8] p-3.5 selectable-text">
        {tab === "journey" && (
          <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 h-full">
            {/* Chapter List */}
            <div className="win-sunken bg-[#fbf8f1] p-1.5 space-y-1">
              {WORK_CHAPTERS.map((item) => {
                const active = item.id === chapter.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedChapter(item.id)}
                    className={`w-full text-left p-2 transition-colors ${
                      active
                        ? "bg-[#1545c2] text-[#fffdf8]"
                        : "hover:bg-[#ece5d8] text-[#221c16]"
                    }`}
                  >
                    <div className="font-mono-retro text-[10px] opacity-80">{item.period}</div>
                    <div className="text-xs font-bold leading-snug">{item.org}</div>
                    <div className="text-[11px] opacity-90 truncate">{item.role}</div>
                  </button>
                );
              })}
            </div>

            {/* Chapter Detail */}
            <div className="win-sunken bg-[#fbf8f1] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2dacd] pb-2">
                <div>
                  <h2 className="font-pixel text-sm text-[#1038a8]">{chapter.role}</h2>
                  <p className="font-mono-retro text-xs text-[#665c4f]">
                    {chapter.org} · {chapter.location}
                  </p>
                </div>
                <span className="font-mono-retro text-[10px] px-2 py-0.5 bg-[#e2dacd] border border-[#7a7062] text-[#221c16]">
                  {chapter.status}
                </span>
              </div>

              <p className="text-xs sm:text-[13px] leading-relaxed text-[#2a241d]">
                {chapter.summary}
              </p>

              <div>
                <div className="font-mono-retro text-[11px] font-semibold uppercase tracking-wider text-[#665c4f] mb-1.5">
                  Focus Threads
                </div>
                <ul className="space-y-1.5">
                  {chapter.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="text-xs text-[#2d261f] flex items-start gap-2"
                    >
                      <span className="text-[#b85c38] font-bold">▸</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {chapter.reflectionPrompt && (
                <div className="bg-[#f2ece0] border border-dashed border-[#9e9383] p-2.5 text-[11px] font-mono-retro text-[#584f44]">
                  📝 {chapter.reflectionPrompt}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "principles" && (
          <div className="space-y-3">
            {PM_PRINCIPLES.map((p) => (
              <div key={p.code} className="win-sunken bg-[#fbf8f1] p-3.5 flex gap-3 items-start">
                <div className="font-pixel text-xs px-2 py-1 bg-[#1038a8] text-[#c5ff4a] shrink-0">
                  {p.code}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#221c16] mb-1">{p.title}</h3>
                  <p className="text-xs leading-relaxed text-[#463d34]">{p.detail}</p>
                </div>
              </div>
            ))}
            <div className="text-right pt-1">
              <a
                href={PROFILE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn inline-block px-3 py-1.5 text-xs font-semibold text-[#1038a8]"
              >
                Want to talk Product or Trust &amp; Safety? Book Time ↗
              </a>
            </div>
          </div>
        )}

        {tab === "simulator" && (
          <div className="space-y-3">
            <div className="win-sunken bg-[#fbf8f1] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-pixel text-xs text-[#1038a8]">
                  COMMUNITY_MOD_98.EXE (JUST FOR FUN)
                </span>
                <span className="font-mono-retro text-[11px] text-[#665c4f]">
                  Case {sampleIdx + 1} / {SPAM_SAMPLES.length}
                </span>
              </div>
              <p className="text-xs text-[#5c5246]">
                A playful 1998-style mini-triage inspired by fighting spam (and its friends) in
                online communities:
              </p>

              <div className="bg-[#f4eee2] border-2 border-[#7a7062] p-3 font-mono-retro text-xs text-[#221c16]">
                &ldquo;{sample.text}&rdquo;
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleVote(false)}
                  className="win-btn px-3 py-1.5 text-xs font-semibold text-[#1e6e36]"
                >
                  ✓ Keep Comment
                </button>
                <button
                  type="button"
                  onClick={() => handleVote(true)}
                  className="win-btn px-3 py-1.5 text-xs font-semibold text-[#b83227]"
                >
                  ✕ Quarantine Spam
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSampleIdx((i) => (i + 1) % SPAM_SAMPLES.length);
                    setGuessResult(null);
                  }}
                  className="win-btn px-3 py-1.5 text-xs ml-auto"
                >
                  Next Sample →
                </button>
              </div>

              {guessResult && (
                <div className="p-2.5 bg-[#182238] text-[#c5ff4a] font-mono-retro text-xs">
                  {guessResult}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

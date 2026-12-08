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
    <div className="flex flex-col h-full min-h-0 gap-3">
      {/* Clean Header + Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "journey", label: "Journey Timeline" },
              { id: "principles", label: "PM Principles" },
              { id: "simulator", label: "Spam Shield Toy" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-[14.5px] font-semibold ${
                tab === t.id ? "win-btn-primary" : "win-btn text-[#171310]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <a
          href="https://www.linkedin.com/in/armaanshahanshah/"
          target="_blank"
          rel="noopener noreferrer"
          className="win-btn px-4 py-2 text-[14px] font-semibold text-[#103bb5]"
        >
          View LinkedIn Profile ↗
        </a>
      </div>

      {/* Expansive Editorial Canvas */}
      <div className="flex-1 min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fffefb] p-6 sm:p-8 selectable-text">
        <div className="max-w-5xl mx-auto">
          {tab === "journey" && (
            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
              {/* Chapter List */}
              <div className="space-y-3">
                <div className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#52493f]">
                  Career Chapters
                </div>
                {WORK_CHAPTERS.map((item) => {
                  const active = item.id === chapter.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedChapter(item.id)}
                      className={`w-full text-left p-4 transition-all ${
                        active ? "win-btn-primary" : "win-btn text-[#171310]"
                      }`}
                    >
                      <div className="font-mono-retro text-[12px] opacity-85">{item.period}</div>
                      <div className="text-[17px] font-bold leading-snug mt-0.5">{item.org}</div>
                      <div className="text-[14px] opacity-90 mt-1">{item.role}</div>
                    </button>
                  );
                })}
              </div>

              {/* Chapter Narrative */}
              <div className="space-y-5 lg:border-l lg:border-[#e5ded2] lg:pl-7">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e5ded2] pb-4">
                  <div>
                    <span className="font-mono-retro text-[12px] font-bold uppercase tracking-wider text-[#b4532e]">
                      {chapter.period} · {chapter.location}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#171310] mt-1">
                      {chapter.role}
                    </h2>
                    <p className="text-[16px] font-semibold text-[#103bb5] mt-0.5">
                      {chapter.org}
                    </p>
                  </div>
                  <span className="font-mono-retro text-[12px] font-bold px-3 py-1 bg-[#ebe5da] text-[#171310]">
                    {chapter.status}
                  </span>
                </div>

                <p className="text-[17px] leading-[1.7] text-[#241e19]">{chapter.summary}</p>

                <div className="space-y-3">
                  <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#52493f]">
                    Key Focus Areas
                  </div>
                  <ul className="space-y-2.5">
                    {chapter.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="text-[16px] text-[#241e19] flex items-start gap-3"
                      >
                        <span className="text-[#103bb5] font-bold">▸</span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {chapter.reflectionPrompt && (
                  <div className="bg-[#f5f0e7] border-l-4 border-[#103bb5] p-4 text-[15px] text-[#2f2821]">
                    📝 {chapter.reflectionPrompt}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "principles" && (
            <div className="space-y-5 max-w-3xl">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#171310]">
                  How I Think About Product
                </h2>
                <p className="text-[16px] text-[#52493f] mt-1">
                  Lessons shaped by Trust &amp; Safety, scale, and building hands-on.
                </p>
              </div>
              {PM_PRINCIPLES.map((p) => (
                <div
                  key={p.code}
                  className="border-2 border-[#d3cabd] bg-[#faf7f0] p-6 flex gap-5 items-start"
                >
                  <div className="font-pixel text-[14px] px-3 py-1.5 bg-[#103bb5] text-[#c5ff4a] shrink-0">
                    {p.code}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#171310] mb-1.5">{p.title}</h3>
                    <p className="text-[16px] leading-[1.7] text-[#3a322a]">{p.detail}</p>
                  </div>
                </div>
              ))}
              <div className="pt-2">
                <a
                  href={PROFILE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-btn-primary inline-block px-5 py-3 text-[15px] font-semibold"
                >
                  Want to talk Product or Trust &amp; Safety? Book Time ↗
                </a>
              </div>
            </div>
          )}

          {tab === "simulator" && (
            <div className="space-y-5 max-w-2xl">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-[#171310]">
                  Spam Shield Mini-Toy
                </h2>
                <span className="font-mono-retro text-[13.5px] font-bold text-[#52493f]">
                  Case {sampleIdx + 1} / {SPAM_SAMPLES.length}
                </span>
              </div>
              <p className="text-[16px] text-[#453d34]">
                A playful 1998-style comment triage inspired by fighting spam (and its friends) in
                online communities:
              </p>

              <div className="bg-[#f8f4ec] border-2 border-[#1e1914] p-5 font-mono-retro text-[16px] leading-relaxed text-[#171310]">
                &ldquo;{sample.text}&rdquo;
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleVote(false)}
                  className="win-btn px-5 py-2.5 text-[15px] font-bold text-[#166534]"
                >
                  ✓ Keep Comment
                </button>
                <button
                  type="button"
                  onClick={() => handleVote(true)}
                  className="win-btn px-5 py-2.5 text-[15px] font-bold text-[#b91c1c]"
                >
                  ✕ Quarantine Spam
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSampleIdx((i) => (i + 1) % SPAM_SAMPLES.length);
                    setGuessResult(null);
                  }}
                  className="win-btn px-5 py-2.5 text-[15px] font-semibold ml-auto"
                >
                  Next Sample →
                </button>
              </div>

              {guessResult && (
                <div className="p-4 bg-[#171310] text-[#c5ff4a] font-mono-retro text-[15px]">
                  {guessResult}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

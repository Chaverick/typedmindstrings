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
    <div className="flex flex-col h-full min-h-0 gap-2.5">
      {/* Header Banner */}
      <div className="bg-[#182238] text-[#fdfbf6] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 border-2 border-[#29221b]">
        <div>
          <div className="font-pixel text-[14px] text-[#c5ff4a]">WORK.EXE — CAREER ARCHIVE</div>
          <div className="font-mono-retro text-[13px] text-[#d1dffa] mt-1">
            Product Management · Trust &amp; Safety · YouTube Communities
          </div>
        </div>
        <a
          href="https://www.linkedin.com/in/armaanshahanshah/"
          target="_blank"
          rel="noopener noreferrer"
          className="win-btn px-3.5 py-1.5 text-[13px] font-semibold shrink-0"
        >
          Open LinkedIn ↗
        </a>
      </div>

      {/* Spacious Tabs */}
      <div className="flex flex-wrap items-center gap-2 px-0.5">
        {(
          [
            { id: "journey", label: "Journey Timeline" },
            { id: "principles", label: "How I Think (PM)" },
            { id: "simulator", label: "Spam Shield Mini-Toy" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-[14px] font-semibold ${
              tab === t.id ? "win-btn-primary" : "win-btn text-[#29221b]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fdfbf6] p-5 selectable-text">
        {tab === "journey" && (
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
            {/* Chapter Selector */}
            <div className="space-y-2">
              {WORK_CHAPTERS.map((item) => {
                const active = item.id === chapter.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedChapter(item.id)}
                    className={`w-full text-left p-3.5 transition-all ${
                      active
                        ? "win-btn-primary"
                        : "win-btn text-[#1e1812] hover:border-[#113cb0]"
                    }`}
                  >
                    <div className="font-mono-retro text-[11px] opacity-80">{item.period}</div>
                    <div className="text-[15px] font-bold leading-snug mt-0.5">{item.org}</div>
                    <div className="text-[13px] opacity-90 mt-0.5">{item.role}</div>
                  </button>
                );
              })}
            </div>

            {/* Chapter Detail */}
            <div className="border-2 border-[#d5ccbd] bg-[#faf6ee] p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-[#e6dfd2] pb-3">
                <div>
                  <h2 className="font-pixel text-base text-[#113cb0]">{chapter.role}</h2>
                  <p className="font-mono-retro text-[13px] text-[#5c5246] mt-1">
                    {chapter.org} · {chapter.location}
                  </p>
                </div>
                <span className="font-mono-retro text-[12px] font-semibold px-2.5 py-1 bg-[#e6dfd2] border border-[#7d7365] text-[#1e1812]">
                  {chapter.status}
                </span>
              </div>

              <p className="text-[15.5px] leading-[1.65] text-[#29221b]">{chapter.summary}</p>

              <div>
                <div className="font-mono-retro text-[12px] font-bold uppercase tracking-wider text-[#5c5246] mb-2">
                  Key Focus Areas
                </div>
                <ul className="space-y-2">
                  {chapter.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="text-[14.5px] text-[#2f2821] flex items-start gap-2.5"
                    >
                      <span className="text-[#b85c38] font-bold mt-0.5">▸</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {chapter.reflectionPrompt && (
                <div className="bg-[#f1eadc] border-l-4 border-[#113cb0] p-3.5 text-[13.5px] font-mono-retro text-[#433a30]">
                  📝 {chapter.reflectionPrompt}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "principles" && (
          <div className="space-y-4">
            {PM_PRINCIPLES.map((p) => (
              <div
                key={p.code}
                className="border-2 border-[#d5ccbd] bg-[#faf6ee] p-5 flex gap-4 items-start"
              >
                <div className="font-pixel text-[14px] px-3 py-1.5 bg-[#113cb0] text-[#c5ff4a] shrink-0">
                  {p.code}
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#1e1812] mb-1.5">{p.title}</h3>
                  <p className="text-[15px] leading-[1.65] text-[#433a30]">{p.detail}</p>
                </div>
              </div>
            ))}
            <div className="pt-2">
              <a
                href={PROFILE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn-primary inline-block px-5 py-2.5 text-[14px] font-semibold"
              >
                Want to chat Product or Trust &amp; Safety? Book Time ↗
              </a>
            </div>
          </div>
        )}

        {tab === "simulator" && (
          <div className="border-2 border-[#d5ccbd] bg-[#faf6ee] p-5 space-y-4 max-w-2xl">
            <div className="flex items-center justify-between gap-2">
              <span className="font-pixel text-[13px] text-[#113cb0]">
                COMMUNITY_MOD_98.EXE (JUST FOR FUN)
              </span>
              <span className="font-mono-retro text-[13px] font-semibold text-[#5c5246]">
                Case {sampleIdx + 1} / {SPAM_SAMPLES.length}
              </span>
            </div>
            <p className="text-[14.5px] text-[#4c4339]">
              A playful 1998-style mini-triage inspired by fighting spam (and its friends) in
              online communities:
            </p>

            <div className="bg-[#fffefb] border-2 border-[#7d7365] p-4 font-mono-retro text-[14.5px] text-[#1e1812]">
              &ldquo;{sample.text}&rdquo;
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => handleVote(false)}
                className="win-btn px-4 py-2 text-[14px] font-semibold text-[#186830]"
              >
                ✓ Keep Comment
              </button>
              <button
                type="button"
                onClick={() => handleVote(true)}
                className="win-btn px-4 py-2 text-[14px] font-semibold text-[#b52c22]"
              >
                ✕ Quarantine Spam
              </button>
              <button
                type="button"
                onClick={() => {
                  setSampleIdx((i) => (i + 1) % SPAM_SAMPLES.length);
                  setGuessResult(null);
                }}
                className="win-btn px-4 py-2 text-[14px] font-semibold ml-auto"
              >
                Next Sample →
              </button>
            </div>

            {guessResult && (
              <div className="p-4 bg-[#182238] text-[#c5ff4a] font-mono-retro text-[14px]">
                {guessResult}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

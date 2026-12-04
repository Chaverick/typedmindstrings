"use client";

import React, { useState } from "react";
import { PROFILE, SOCIAL_PROFILES } from "@/data/profile";

export function ContactWindow() {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyDraft = () => {
    const composed = `Hey Armaan! ${name ? `I'm ${name}. ` : ""}${
      note || "Loved exploring your Windows 98 website — would love to connect!"
    }`;
    navigator.clipboard?.writeText(composed).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll p-2 space-y-4 selectable-text">
      {/* Primary CTA: Book Time */}
      <div className="bg-[#113cb0] text-[#fffefb] p-5 border-2 border-[#1e1812] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="font-pixel text-[12px] text-[#c5ff4a]">FASTEST WAY TO REACH ME</div>
          <h2 className="text-xl font-bold mt-1">Grab time on my calendar</h2>
          <p className="text-[14.5px] text-[#d6e4ff] mt-1">
            Happy to chat Product Management, YouTube Trust &amp; Safety, AI tinkering, or SF coffee.
          </p>
        </div>
        <a
          href={PROFILE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="win-btn px-5 py-2.5 text-[14px] font-pixel text-[#1e1812] text-center shrink-0"
        >
          📅 Book Time ↗
        </a>
      </div>

      {/* Direct Channels */}
      <div className="win-sunken bg-[#fdfbf6] p-4 sm:p-5 space-y-3">
        <div className="font-mono-retro text-[12px] font-bold uppercase tracking-wider text-[#5c5246]">
          Find me around the internet
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SOCIAL_PROFILES.filter((s) => s.id !== "calendar").map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="win-btn p-3 flex items-center justify-between gap-2 text-[14px]"
            >
              <span className="font-bold text-[#1e1812]">{s.name}</span>
              <span className="font-mono-retro text-[13px] font-semibold text-[#113cb0] truncate">
                {s.handle} ↗
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Quick-Draft Composer */}
      <div className="win-sunken bg-[#fdfbf6] p-4 sm:p-5 space-y-3">
        <div className="font-mono-retro text-[12px] font-bold uppercase tracking-wider text-[#5c5246]">
          Quick DM Draft Helper (copy &amp; paste on LinkedIn or X)
        </div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="win-sunken w-full px-3.5 py-2.5 text-[14.5px] bg-[#fffefb] outline-none"
        />
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Hey Armaan — loved poking around your Win98 desktop..."
          className="win-sunken w-full px-3.5 py-2.5 text-[14.5px] bg-[#fffefb] outline-none resize-none"
        />
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyDraft}
            className="win-btn-primary px-4 py-2 text-[13.5px] font-semibold"
          >
            {copied ? "✓ Copied to Clipboard!" : "📋 Copy Message"}
          </button>
          <a
            href="https://www.linkedin.com/in/armaanshahanshah/"
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn px-4 py-2 text-[13.5px] font-semibold"
          >
            Open LinkedIn DM ↗
          </a>
          <a
            href="https://x.com/MindString"
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn px-4 py-2 text-[13.5px] font-semibold"
          >
            Open X (@MindString) ↗
          </a>
        </div>
      </div>
    </div>
  );
}

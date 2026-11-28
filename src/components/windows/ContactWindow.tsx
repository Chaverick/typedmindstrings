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
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll p-2 space-y-3 selectable-text">
      {/* Primary CTA: Book Time */}
      <div className="bg-[#1038a8] text-[#fffdf8] p-4 border-2 border-[#221c16] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="font-pixel text-xs text-[#c5ff4a]">FASTEST WAY TO REACH ME</div>
          <h2 className="text-base font-bold mt-1">Grab time on my calendar</h2>
          <p className="text-xs text-[#d6e4ff] mt-0.5">
            Happy to chat Product Management, YouTube Trust &amp; Safety, AI tinkering, or SF coffee.
          </p>
        </div>
        <a
          href={PROFILE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="win-btn px-4 py-2 text-xs font-pixel text-[#221c16] text-center shrink-0"
        >
          📅 Book Time ↗
        </a>
      </div>

      {/* Direct Channels */}
      <div className="win-sunken bg-[#fbf8f1] p-3.5 space-y-2">
        <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#665c4f]">
          Find me around the internet
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SOCIAL_PROFILES.filter((s) => s.id !== "calendar").map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="win-btn p-2.5 flex items-center justify-between gap-2 text-xs"
            >
              <span className="font-semibold text-[#221c16]">{s.name}</span>
              <span className="font-mono-retro text-[11px] text-[#1038a8] truncate">
                {s.handle} ↗
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Retro Quick-Draft Composer */}
      <div className="win-sunken bg-[#fbf8f1] p-3.5 space-y-2.5">
        <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#665c4f]">
          Quick DM Draft Helper (copy &amp; send on LinkedIn or X)
        </div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="win-sunken w-full px-2.5 py-1.5 text-xs bg-[#fffdf8] outline-none"
        />
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Hey Armaan — loved poking around your Win98 desktop..."
          className="win-sunken w-full px-2.5 py-1.5 text-xs bg-[#fffdf8] outline-none resize-none"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyDraft}
            className="win-btn px-3 py-1.5 text-xs font-semibold text-[#1038a8]"
          >
            {copied ? "✓ Copied to Clipboard!" : "📋 Copy Message"}
          </button>
          <a
            href="https://www.linkedin.com/in/armaanshahanshah/"
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn px-3 py-1.5 text-xs"
          >
            Open LinkedIn DM ↗
          </a>
          <a
            href="https://x.com/MindString"
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn px-3 py-1.5 text-xs"
          >
            Open X (@MindString) ↗
          </a>
        </div>
      </div>
    </div>
  );
}

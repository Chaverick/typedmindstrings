"use client";

import React, { useState } from "react";
import { PROFILE, SOCIAL_PROFILES } from "@/data/profile";

export function ContactWindow() {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyDraft = () => {
    const composed = `Hey Armaan! ${name ? `I'm ${name}. ` : ""}${
      note || "Loved exploring your website — would love to connect!"
    }`;
    navigator.clipboard?.writeText(composed).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll win-sunken bg-[#fffefb] p-6 sm:p-8 selectable-text">
      <div className="max-w-4xl mx-auto w-full space-y-6">
        {/* Primary CTA: Pay It Forward Appointments */}
        <div className="bg-[#103bb5] text-[#ffffff] p-6 border-2 border-[#1e1914] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-pixel text-[11px] text-[#c5ff4a]">
              PAY IT FORWARD APPOINTMENTS
            </div>
            <h2 className="text-2xl font-bold mt-1.5">Book time on my calendar</h2>
            <p className="text-[15.5px] text-[#dbe7ff] mt-1 max-w-xl leading-relaxed">
              I keep open Pay It Forward slots for chats on Product Management, Trust &amp; Safety,
              AI tinkering, or navigating tech careers and SF life.
            </p>
          </div>
          <a
            href={PROFILE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn px-5 py-3 text-[15px] font-bold text-[#171310] text-center shrink-0"
          >
            📅 Book Pay It Forward ↗
          </a>
        </div>

        {/* Direct Channels */}
        <div className="space-y-3">
          <div className="text-[13px] font-bold uppercase tracking-wider text-[#52493f]">
            Find me around the internet
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SOCIAL_PROFILES.filter((s) => s.id !== "calendar").map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn p-4 flex items-center justify-between gap-2 text-[15px]"
              >
                <span className="font-bold text-[#171310]">{s.name}</span>
                <span className="font-mono-retro text-[13.5px] font-semibold text-[#103bb5] truncate">
                  {s.handle} ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick-Draft Composer */}
        <div className="border-2 border-[#d3cabd] bg-[#faf7f0] p-6 space-y-4">
          <div className="text-[14px] font-bold text-[#171310]">
            Quick DM Draft Helper (copy &amp; send on LinkedIn or X)
          </div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            className="win-sunken w-full px-4 py-3 text-[15.5px] bg-[#ffffff] outline-none"
          />
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Hey Armaan — loved poking around your desktop..."
            className="win-sunken w-full px-4 py-3 text-[15.5px] bg-[#ffffff] outline-none resize-none"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyDraft}
              className="win-btn-primary px-5 py-2.5 text-[14.5px] font-semibold"
            >
              {copied ? "✓ Copied to Clipboard!" : "📋 Copy Message"}
            </button>
            <a
              href="https://www.linkedin.com/in/armaanshahanshah/"
              target="_blank"
              rel="noopener noreferrer"
              className="win-btn px-4 py-2.5 text-[14.5px] font-semibold"
            >
              Open LinkedIn DM ↗
            </a>
            <a
              href="https://x.com/MindString"
              target="_blank"
              rel="noopener noreferrer"
              className="win-btn px-4 py-2.5 text-[14.5px] font-semibold"
            >
              Open X (@MindString) ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { SOCIAL_PROFILES, type SocialProfile } from "@/data/profile";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface InternetExplorerWindowProps {
  initialTab?: SocialProfile["id"];
}

export function InternetExplorerWindow({
  initialTab = "linkedin",
}: InternetExplorerWindowProps) {
  const [history, setHistory] = useState<SocialProfile["id"][]>([initialTab]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [loading, setLoading] = useState(false);

  const currentTabId = history[historyIdx] ?? "linkedin";
  const current =
    SOCIAL_PROFILES.find((s) => s.id === currentTabId) ?? SOCIAL_PROFILES[0];

  useEffect(() => {
    if (initialTab && initialTab !== history[historyIdx]) {
      navigate(initialTab);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTab]);

  const navigate = (tabId: SocialProfile["id"]) => {
    setLoading(true);
    setHistory((prev) => [...prev.slice(0, historyIdx + 1), tabId]);
    setHistoryIdx((prev) => prev + 1);
    setTimeout(() => setLoading(false), 180);
  };

  const goBack = () => {
    if (historyIdx > 0) setHistoryIdx((i) => i - 1);
  };

  const goForward = () => {
    if (historyIdx < history.length - 1) setHistoryIdx((i) => i + 1);
  };

  const triggerReload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 200);
  };

  const iconForSocial = (
    id: SocialProfile["id"]
  ): Parameters<typeof PixelIcon>[0]["type"] => {
    if (id === "linkedin") return "linkedin";
    if (id === "twitter") return "twitter";
    if (id === "threads") return "threads";
    if (id === "instagram") return "instagram";
    if (id === "github") return "terminal";
    return "contact";
  };

  return (
    <div className="flex flex-col h-full min-h-0 gap-2.5">
      {/* Toolbar & Address Bar */}
      <div className="flex flex-wrap items-center gap-2 px-1">
        <button
          type="button"
          onClick={goBack}
          disabled={historyIdx === 0}
          className="win-btn px-3.5 py-2 text-[14px] font-semibold disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={goForward}
          disabled={historyIdx >= history.length - 1}
          className="win-btn px-3 py-2 text-[14px] font-semibold disabled:opacity-40"
        >
          →
        </button>
        <button
          type="button"
          onClick={triggerReload}
          className="win-btn px-3.5 py-2 text-[14px] font-semibold"
        >
          ↻ Reload
        </button>

        <div className="flex items-center gap-2 flex-1 min-w-[240px]">
          <div className="win-sunken flex-1 px-3.5 py-2 font-mono-retro text-[13.5px] text-[#171310] truncate bg-[#fffefb]">
            {current.url}
          </div>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn-primary px-4 py-2 text-[14px] font-semibold shrink-0"
          >
            Open Live ↗
          </a>
        </div>
      </div>

      {/* Profile Tabs */}
      <div className="flex items-center gap-2 px-1 overflow-x-auto pb-0.5">
        {SOCIAL_PROFILES.map((s) => {
          const active = s.id === current.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => navigate(s.id)}
              className={`px-4 py-2 text-[14.5px] font-semibold flex items-center gap-2 shrink-0 ${
                active ? "win-btn-primary" : "win-btn text-[#171310]"
              }`}
            >
              <PixelIcon type={iconForSocial(s.id)} size={20} />
              <span>{s.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Browser Viewport */}
      <div className="win-sunken flex-1 min-h-0 overflow-y-auto win-scroll bg-[#fffefb] p-6 sm:p-8 selectable-text">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-center font-mono-retro text-[15px] text-[#52493f]">
            <div className="animate-spin text-2xl">🌐</div>
            <div>Connecting to {current.name}...</div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Platform Header */}
            <div
              className="p-6 text-[#ffffff] border-2 border-[#1e1914] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ backgroundColor: current.accent }}
            >
              <div className="flex items-center gap-4">
                <div className="bg-[#ffffff] p-2 border-2 border-[#1e1914]">
                  <PixelIcon type={iconForSocial(current.id)} size={44} />
                </div>
                <div>
                  <div className="text-2xl font-bold leading-tight">{current.name}</div>
                  <div className="font-mono-retro text-[14.5px] opacity-95 mt-0.5">
                    Armaan Shahanshah · {current.handle}
                  </div>
                </div>
              </div>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn px-5 py-2.5 text-[15px] font-bold text-[#171310] text-center shrink-0"
              >
                Open Live Profile ↗
              </a>
            </div>

            {/* Profile Card */}
            <div className="border-2 border-[#d3cabd] bg-[#faf7f0] p-6 space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#171310]">{current.tagline}</h2>
                <p className="text-[16.5px] text-[#3a322a] mt-2 leading-[1.7]">{current.vibe}</p>
              </div>

              <div className="border-t border-[#e5ded2] pt-5">
                <div className="text-[13px] font-bold uppercase tracking-wider text-[#52493f] mb-3">
                  What you&apos;ll find here
                </div>
                <ul className="space-y-2.5">
                  {current.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-[16px] text-[#241e19] flex items-start gap-3"
                    >
                      <span className="text-[#103bb5] font-bold">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#e5ded2] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13.5px] text-[#52493f]">
                  🛡️ {current.name} blocks raw iframe embedding — click to launch the live page.
                </span>
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-btn-primary px-5 py-2.5 text-[15px] font-semibold"
                >
                  Launch {current.name} ↗
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

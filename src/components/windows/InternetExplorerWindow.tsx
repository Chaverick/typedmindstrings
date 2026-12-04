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
    setTimeout(() => setLoading(false), 220);
  };

  const goBack = () => {
    if (historyIdx > 0) setHistoryIdx((i) => i - 1);
  };

  const goForward = () => {
    if (historyIdx < history.length - 1) setHistoryIdx((i) => i + 1);
  };

  const triggerReload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 240);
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
    <div className="flex flex-col h-full min-h-0 gap-2">
      {/* Spacious IE Toolbar */}
      <div className="flex flex-wrap items-center gap-2 px-1 py-0.5">
        <button
          type="button"
          onClick={goBack}
          disabled={historyIdx === 0}
          className="win-btn px-3 py-1.5 text-[13px] font-semibold disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={goForward}
          disabled={historyIdx >= history.length - 1}
          className="win-btn px-3 py-1.5 text-[13px] font-semibold disabled:opacity-40"
        >
          →
        </button>
        <button
          type="button"
          onClick={triggerReload}
          className="win-btn px-3 py-1.5 text-[13px] font-semibold"
        >
          ↻ Reload
        </button>

        {/* Address Bar */}
        <div className="flex items-center gap-2 flex-1 min-w-[210px]">
          <div className="win-sunken flex-1 px-3 py-1.5 font-mono-retro text-[13px] text-[#1e1812] truncate bg-[#fdfbf6]">
            {current.url}
          </div>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn-primary px-4 py-1.5 text-[13px] font-semibold shrink-0"
          >
            Open Live ↗
          </a>
        </div>
      </div>

      {/* Prominent Profile Tabs */}
      <div className="flex items-center gap-1.5 px-1 overflow-x-auto pb-0.5">
        {SOCIAL_PROFILES.map((s) => {
          const active = s.id === current.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => navigate(s.id)}
              className={`px-3.5 py-1.5 text-[13.5px] font-semibold flex items-center gap-2 shrink-0 ${
                active ? "win-btn-primary" : "win-btn text-[#1e1812]"
              }`}
            >
              <PixelIcon type={iconForSocial(s.id)} size={18} />
              <span>{s.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Browser Viewport */}
      <div className="win-sunken flex-1 min-h-0 overflow-y-auto win-scroll bg-[#fdfbf6] p-5 sm:p-6 selectable-text">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-center font-mono-retro text-[14px] text-[#5c5246]">
            <div className="animate-spin text-2xl">🌐</div>
            <div>Connecting to {current.name}...</div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-5">
            {/* Platform Header */}
            <div
              className="p-5 text-[#fffefb] border-2 border-[#1e1812] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ backgroundColor: current.accent }}
            >
              <div className="flex items-center gap-3.5">
                <div className="bg-[#fffefb] p-2 border-2 border-[#1e1812]">
                  <PixelIcon type={iconForSocial(current.id)} size={38} />
                </div>
                <div>
                  <div className="font-pixel text-base leading-tight">{current.name}</div>
                  <div className="font-mono-retro text-[13.5px] opacity-95 mt-1">
                    Armaan Shahanshah · {current.handle}
                  </div>
                </div>
              </div>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn px-4 py-2 text-[13.5px] font-pixel text-[#1e1812] text-center shrink-0"
              >
                Open Live ↗
              </a>
            </div>

            {/* Profile Card */}
            <div className="border-2 border-[#c9bfb0] bg-[#fffefb] p-5 space-y-4">
              <div>
                <h2 className="text-[19px] font-bold text-[#1e1812]">{current.tagline}</h2>
                <p className="text-[15px] text-[#433a30] mt-1.5 leading-[1.65]">
                  {current.vibe}
                </p>
              </div>

              <div className="border-t-2 border-[#e6dfd2] pt-4">
                <div className="font-mono-retro text-[12px] font-bold uppercase tracking-wider text-[#5c5246] mb-2.5">
                  Highlights
                </div>
                <ul className="space-y-2">
                  {current.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-[14.5px] text-[#29221b] flex items-start gap-2.5"
                    >
                      <span className="text-[#113cb0] font-bold">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t-2 border-[#e6dfd2] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-retro text-[12px] text-[#5c5246]">
                  🛡️ Note: {current.name} blocks raw iframes — click to open full live profile.
                </span>
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-btn-primary px-4 py-2 text-[13.5px] font-semibold"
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

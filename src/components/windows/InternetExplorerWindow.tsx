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
    setTimeout(() => setLoading(false), 260);
  };

  const goBack = () => {
    if (historyIdx > 0) setHistoryIdx((i) => i - 1);
  };

  const goForward = () => {
    if (historyIdx < history.length - 1) setHistoryIdx((i) => i + 1);
  };

  const triggerReload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 280);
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
    <div className="flex flex-col h-full min-h-0 gap-1">
      {/* Classic IE Toolbar */}
      <div className="flex flex-wrap items-center gap-1 px-1 py-0.5 border-b border-[#c4baab]">
        <button
          type="button"
          onClick={goBack}
          disabled={historyIdx === 0}
          className="win-btn px-2 py-0.5 text-[11px] disabled:opacity-45"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={goForward}
          disabled={historyIdx >= history.length - 1}
          className="win-btn px-2 py-0.5 text-[11px] disabled:opacity-45"
        >
          →
        </button>
        <button
          type="button"
          onClick={triggerReload}
          className="win-btn px-2 py-0.5 text-[11px]"
        >
          ↻ Refresh
        </button>

        {/* Address Bar */}
        <div className="flex items-center gap-1.5 flex-1 min-w-[180px] ml-1">
          <span className="font-mono-retro text-[11px] text-[#584f44] hidden sm:inline">
            Address
          </span>
          <div className="win-sunken flex-1 px-2 py-0.5 font-mono-retro text-xs text-[#221c16] truncate bg-[#fbf8f1]">
            {current.url}
          </div>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="win-btn px-2.5 py-0.5 text-[11px] font-semibold text-[#1038a8] shrink-0"
          >
            Go ↗
          </a>
        </div>
      </div>

      {/* Links / Favorites Bookmark Bar */}
      <div className="flex items-center gap-1 px-1 py-0.5 overflow-x-auto border-b border-[#c4baab]">
        <span className="font-mono-retro text-[10px] text-[#665c4f] mr-1 shrink-0">
          Links:
        </span>
        {SOCIAL_PROFILES.map((s) => {
          const active = s.id === current.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => navigate(s.id)}
              className={`px-2 py-0.5 text-[11px] flex items-center gap-1 shrink-0 ${
                active ? "win-btn-pressed font-semibold text-[#1038a8]" : "win-btn"
              }`}
            >
              <PixelIcon type={iconForSocial(s.id)} size={13} />
              <span>{s.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Browser Viewport */}
      <div className="win-sunken flex-1 min-h-0 overflow-y-auto win-scroll bg-[#fbf8f1] p-4 selectable-text">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-center font-mono-retro text-xs text-[#665c4f]">
            <div className="animate-spin text-lg">🌐</div>
            <div>Dialing 56K modem → {current.name}...</div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-4">
            {/* Retro Site Header Banner */}
            <div
              className="p-4 text-[#fffdf8] border-2 border-[#221c16] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{ backgroundColor: current.accent }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#fffdf8] p-1.5 border border-[#221c16]">
                  <PixelIcon type={iconForSocial(current.id)} size={32} />
                </div>
                <div>
                  <div className="font-pixel text-sm leading-tight">{current.name}</div>
                  <div className="font-mono-retro text-xs opacity-90 mt-0.5">
                    Armaan Shahanshah · {current.handle}
                  </div>
                </div>
              </div>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn px-3.5 py-1.5 text-xs font-pixel text-[#221c16] text-center shrink-0"
              >
                Open Live Profile ↗
              </a>
            </div>

            {/* Honest Retro Frame Notice */}
            <div className="bg-[#f3ede1] border border-[#b7ad9d] px-3 py-2 text-[11px] font-mono-retro text-[#584f44] flex items-center justify-between gap-2">
              <span>
                🛡️ IE 98 Portal View: {current.name} blocks direct iframe embedding — previewing
                Armaan&apos;s live portal card below.
              </span>
            </div>

            {/* Profile Card Content */}
            <div className="border-2 border-[#c4baab] bg-[#fffdf8] p-4 space-y-3">
              <div>
                <h2 className="text-base font-bold text-[#221c16]">{current.tagline}</h2>
                <p className="text-xs sm:text-[13px] text-[#4b4238] mt-1 leading-relaxed">
                  {current.vibe}
                </p>
              </div>

              <div className="border-t border-[#e2dacd] pt-3">
                <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#665c4f] mb-2">
                  What you&apos;ll find here
                </div>
                <ul className="space-y-1.5">
                  {current.highlights.map((h) => (
                    <li key={h} className="text-xs text-[#2d261f] flex items-start gap-2">
                      <span className="text-[#1038a8] font-bold">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2dacd]">
                <span className="font-mono-retro text-[11px] text-[#665c4f] truncate">
                  {current.url}
                </span>
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win-btn px-3 py-1 text-xs font-semibold text-[#1038a8]"
                >
                  Launch {current.name} in New Tab ↗
                </a>
              </div>
            </div>

            {/* Quick All-Socials Directory Grid */}
            <div className="pt-1">
              <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#665c4f] mb-2">
                All Bookmarked Portals
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SOCIAL_PROFILES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => navigate(s.id)}
                    className={`p-2 text-left flex items-center gap-2 border transition-colors ${
                      s.id === current.id
                        ? "border-[#1038a8] bg-[#e9f0ff]"
                        : "border-[#c4baab] bg-[#f7f3ea] hover:bg-[#ece5d8]"
                    }`}
                  >
                    <PixelIcon type={iconForSocial(s.id)} size={18} />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">{s.shortLabel}</div>
                      <div className="font-mono-retro text-[10px] text-[#665c4f] truncate">
                        {s.handle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

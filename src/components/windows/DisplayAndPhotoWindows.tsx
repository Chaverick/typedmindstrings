"use client";

import React from "react";
import { WALLPAPERS } from "@/data/profile";

interface DisplayWindowProps {
  wallpaperId: string;
  customWallpaperUrl: string | null;
  crtEnabled: boolean;
  showArtifacts: boolean;
  onSelectWallpaper: (id: string) => void;
  onUploadCustomWallpaper: (url: string) => void;
  onToggleCrt: () => void;
  onToggleArtifacts: () => void;
  onTriggerScreensaver: () => void;
}

export function DisplayPropertiesWindow({
  wallpaperId,
  customWallpaperUrl,
  crtEnabled,
  showArtifacts,
  onSelectWallpaper,
  onUploadCustomWallpaper,
  onToggleCrt,
  onToggleArtifacts,
  onTriggerScreensaver,
}: DisplayWindowProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    onUploadCustomWallpaper(objectUrl);
  };

  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll p-2 space-y-3">
      {/* Mini CRT Monitor Preview */}
      <div className="flex justify-center py-2">
        <div className="win-raised p-2.5 bg-[#d6cdc0] w-56">
          <div className="win-sunken h-28 overflow-hidden relative bg-[#221c16]">
            {customWallpaperUrl && wallpaperId === "custom" ? (
              <img
                src={customWallpaperUrl}
                alt="Custom wallpaper preview"
                className="w-full h-full object-cover"
              />
            ) : wallpaperId === "sf-y2k" ? (
              <img
                src="/images/sf-y2k-wallpaper.jpg"
                alt="SF Y2K Wallpaper"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className={`w-full h-full wallpaper-${wallpaperId}`} />
            )}
            <div className="absolute bottom-0 left-0 right-0 h-3 bg-[#e2dacd] border-t border-[#fffdf8]" />
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono-retro text-[9px] text-[#5c5246]">
            <span>TRINITRON-98</span>
            <span className="w-2 h-2 rounded-full bg-[#46c956] inline-block" />
          </div>
        </div>
      </div>

      {/* Wallpaper Picker */}
      <div className="win-sunken bg-[#fbf8f1] p-3 space-y-2">
        <div className="font-mono-retro text-[10px] uppercase tracking-wider text-[#665c4f]">
          Desktop Wallpaper
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {WALLPAPERS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              onClick={() => onSelectWallpaper(wp.id)}
              className={`p-2 text-left border transition-colors ${
                wallpaperId === wp.id
                  ? "bg-[#1545c2] text-[#fffdf8] border-[#221c16]"
                  : "bg-[#f4eee2] hover:bg-[#ece5d8] text-[#221c16] border-[#c4baab]"
              }`}
            >
              <div className="text-xs font-semibold">{wp.name}</div>
              <div
                className={`text-[10px] ${
                  wallpaperId === wp.id ? "text-[#d5e5ff]" : "text-[#665c4f]"
                }`}
              >
                {wp.subtitle}
              </div>
            </button>
          ))}
        </div>

        {/* Try Your Own Photo Locally! */}
        <div className="pt-2 border-t border-[#e2dacd] flex flex-wrap items-center justify-between gap-2">
          <div className="text-[11px] text-[#4b4238]">
            Want to test your own photo as wallpaper?
          </div>
          <label className="win-btn px-2.5 py-1 text-[11px] font-semibold text-[#1038a8] cursor-retro-pointer">
            📷 Try Local Photo...
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Display Toggles */}
      <div className="win-sunken bg-[#fbf8f1] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <label className="flex items-center gap-2 cursor-retro-pointer">
          <input type="checkbox" checked={crtEnabled} onChange={onToggleCrt} />
          <span>CRT scanline texture</span>
        </label>
        <label className="flex items-center gap-2 cursor-retro-pointer">
          <input
            type="checkbox"
            checked={showArtifacts}
            onChange={onToggleArtifacts}
          />
          <span>Floating desktop artifacts</span>
        </label>
        <button
          type="button"
          onClick={onTriggerScreensaver}
          className="win-btn px-2.5 py-1 text-[11px]"
        >
          ✨ Preview Screensaver
        </button>
      </div>
    </div>
  );
}

export function PhotoViewerWindow() {
  const photos = [
    {
      file: "SF_DESK_98.JPG",
      src: "/images/retro-desk.jpg",
      caption:
        "San Francisco golden hour — vintage CRT mood, stoneware mug, notebook sketches & vibe-coding bench.",
    },
    {
      file: "WORKSHOP_CLAY.JPG",
      src: "/images/workshop-craft.jpg",
      caption:
        "From The Workshop — raw stoneware ceramic bowls & mechanical drawings on wood.",
    },
    {
      file: "SF_HORIZON_WALLPAPER.BMP",
      src: "/images/sf-y2k-wallpaper.jpg",
      caption:
        "Custom Y2K San Francisco Bay horizon wallpaper generated for typedmindstrings OS 98.",
    },
  ];
  const [idx, setIdx] = React.useState(0);
  const current = photos[idx];

  return (
    <div className="flex flex-col h-full min-h-0 gap-1.5">
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex gap-1">
          {photos.map((p, i) => (
            <button
              key={p.file}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2 py-0.5 text-[11px] font-mono-retro ${
                i === idx ? "win-btn-pressed font-semibold text-[#1038a8]" : "win-btn"
              }`}
            >
              {p.file}
            </button>
          ))}
        </div>
      </div>

      <div className="win-sunken flex-1 min-h-0 bg-[#1d1915] flex items-center justify-center p-2 overflow-hidden">
        <img
          src={current.src}
          alt={current.caption}
          className="max-w-full max-h-full object-contain border border-[#52493f]"
        />
      </div>

      <div className="win-sunken-soft px-2.5 py-1.5 font-mono-retro text-[11px] text-[#3a322a]">
        {current.caption}
      </div>
    </div>
  );
}

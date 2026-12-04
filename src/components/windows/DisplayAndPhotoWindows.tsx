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
    <div className="flex flex-col h-full min-h-0 overflow-y-auto win-scroll p-2 space-y-4">
      {/* Mini CRT Monitor Preview */}
      <div className="flex justify-center py-2">
        <div className="win-raised p-3 bg-[#d6cdc0] w-72">
          <div className="win-sunken h-36 overflow-hidden relative bg-[#221c16]">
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
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#e6dfd2] border-t border-[#fffefb]" />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono-retro text-[11px] text-[#4c4339]">
            <span>TRINITRON-98 PRO</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#46c956] inline-block" />
          </div>
        </div>
      </div>

      {/* Wallpaper Picker */}
      <div className="win-sunken bg-[#fdfbf6] p-4 space-y-3">
        <div className="font-mono-retro text-[12px] font-bold uppercase tracking-wider text-[#5c5246]">
          Desktop Wallpaper
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {WALLPAPERS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              onClick={() => onSelectWallpaper(wp.id)}
              className={`p-3 text-left transition-all ${
                wallpaperId === wp.id
                  ? "win-btn-primary"
                  : "win-btn text-[#1e1812]"
              }`}
            >
              <div className="text-[14px] font-bold">{wp.name}</div>
              <div
                className={`text-[12px] mt-0.5 ${
                  wallpaperId === wp.id ? "text-[#d5e5ff]" : "text-[#5c5246]"
                }`}
              >
                {wp.subtitle}
              </div>
            </button>
          ))}
        </div>

        {/* Try Your Own Photo Locally */}
        <div className="pt-3 border-t-2 border-[#e6dfd2] flex flex-wrap items-center justify-between gap-3">
          <div className="text-[13.5px] font-medium text-[#433a30]">
            Want to preview your own personal photo as the wallpaper?
          </div>
          <label className="win-btn-primary px-4 py-2 text-[13.5px] font-semibold cursor-retro-pointer">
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
      <div className="win-sunken bg-[#fdfbf6] p-4 flex flex-wrap items-center justify-between gap-3 text-[14px]">
        <label className="flex items-center gap-2.5 font-medium cursor-retro-pointer">
          <input type="checkbox" checked={crtEnabled} onChange={onToggleCrt} className="w-4 h-4" />
          <span>Subtle CRT scanlines</span>
        </label>
        <label className="flex items-center gap-2.5 font-medium cursor-retro-pointer">
          <input
            type="checkbox"
            checked={showArtifacts}
            onChange={onToggleArtifacts}
            className="w-4 h-4"
          />
          <span>Right-side desk artifacts</span>
        </label>
        <button
          type="button"
          onClick={onTriggerScreensaver}
          className="win-btn px-3.5 py-1.5 text-[13.5px] font-semibold"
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
    <div className="flex flex-col h-full min-h-0 gap-2">
      <div className="flex flex-wrap items-center gap-2 px-1">
        {photos.map((p, i) => (
          <button
            key={p.file}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 text-[13px] font-mono-retro font-semibold ${
              i === idx ? "win-btn-primary" : "win-btn"
            }`}
          >
            {p.file}
          </button>
        ))}
      </div>

      <div className="win-sunken flex-1 min-h-0 bg-[#1d1915] flex items-center justify-center p-3 overflow-hidden">
        <img
          src={current.src}
          alt={current.caption}
          className="max-w-full max-h-full object-contain border-2 border-[#52493f]"
        />
      </div>

      <div className="win-sunken-soft px-3.5 py-2.5 font-mono-retro text-[13px] text-[#2f2821]">
        {current.caption}
      </div>
    </div>
  );
}

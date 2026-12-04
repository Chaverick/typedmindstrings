"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PROFILE,
  SOCIAL_PROFILES,
  SYSTEM_NOTIFICATIONS,
  type SocialProfile,
} from "@/data/profile";
import type {
  AppId,
  DesktopIconConfig,
  RetroDialogState,
  WindowState,
} from "@/lib/windowTypes";
import { retroSound } from "@/lib/retroSound";
import { PixelIcon } from "@/components/ui/PixelIcons";
import { WindowFrame } from "@/components/desktop/WindowFrame";
import { StartupScreen } from "@/components/desktop/StartupScreen";
import { Taskbar } from "@/components/desktop/Taskbar";
import { StartMenu } from "@/components/desktop/StartMenu";
import { Screensaver } from "@/components/desktop/Screensaver";
import { BsodOverlay, RetroDialog } from "@/components/desktop/RetroOverlays";
import { MyComputerWindow } from "@/components/windows/MyComputerWindow";
import { WorkWindow } from "@/components/windows/WorkWindow";
import { ProjectsWindow } from "@/components/windows/ProjectsWindow";
import { AiLabWindow } from "@/components/windows/AiLabWindow";
import { WorkshopWindow } from "@/components/windows/WorkshopWindow";
import { InternetExplorerWindow } from "@/components/windows/InternetExplorerWindow";
import { NotepadWindow } from "@/components/windows/NotepadWindow";
import { RecycleBinWindow } from "@/components/windows/RecycleBinWindow";
import { ContactWindow } from "@/components/windows/ContactWindow";
import { TerminalWindow } from "@/components/windows/TerminalWindow";
import {
  DisplayPropertiesWindow,
  PhotoViewerWindow,
} from "@/components/windows/DisplayAndPhotoWindows";

const PRIMARY_ICONS: DesktopIconConfig[] = [
  { id: "ic-computer", label: "My Computer", appId: "my-computer", iconType: "computer", col: 0, row: 0 },
  { id: "ic-work", label: "WORK.EXE", appId: "work", iconType: "work", col: 1, row: 0 },
  { id: "ic-projects", label: "Projects", appId: "projects", iconType: "folder", col: 0, row: 1 },
  { id: "ic-ai", label: "AI Lab", appId: "ai-lab", iconType: "ai-lab", col: 1, row: 1 },
  { id: "ic-workshop", label: "Workshop", appId: "workshop", iconType: "workshop", col: 0, row: 2 },
  { id: "ic-notepad", label: "Notepad", appId: "notepad", iconType: "notepad", col: 1, row: 2 },
];

const SOCIAL_ICONS: DesktopIconConfig[] = [
  { id: "ic-linkedin", label: "LinkedIn", appId: "ie-browser", iconType: "linkedin", socialTab: "linkedin", col: 0, row: 0 },
  { id: "ic-twitter", label: "X / Twitter", appId: "ie-browser", iconType: "twitter", socialTab: "twitter", col: 1, row: 0 },
  { id: "ic-threads", label: "Threads", appId: "ie-browser", iconType: "threads", socialTab: "threads", col: 0, row: 1 },
  { id: "ic-instagram", label: "Instagram", appId: "ie-browser", iconType: "instagram", socialTab: "instagram", col: 1, row: 1 },
];

const UTILITY_ICONS: DesktopIconConfig[] = [
  { id: "ic-contact", label: "Contact", appId: "contact", iconType: "contact", col: 0, row: 0 },
  { id: "ic-terminal", label: "MS-DOS", appId: "terminal", iconType: "terminal", col: 1, row: 0 },
  { id: "ic-recycle", label: "Recycle", appId: "recycle-bin", iconType: "recycle", col: 2, row: 0 },
];

const APP_ICON_MAP: Record<AppId, Parameters<typeof PixelIcon>[0]["type"]> = {
  "my-computer": "computer",
  work: "work",
  projects: "folder",
  "ai-lab": "ai-lab",
  workshop: "workshop",
  "ie-browser": "ie",
  notepad: "notepad",
  "recycle-bin": "recycle",
  contact: "contact",
  terminal: "terminal",
  display: "display",
  "photo-viewer": "photo",
};

const INITIAL_WINDOWS: WindowState[] = [
  { id: "my-computer", title: "My Computer — Armaan Shahanshah", isOpen: true, isMinimized: false, isMaximized: false, zIndex: 12, x: 328, y: 28, width: 760, height: 675 },
  { id: "work", title: "WORK.EXE — PM & Trust & Safety", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 310, y: 36, width: 790, height: 635 },
  { id: "projects", title: "C:\\ARMAAN\\PROJECTS", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 325, y: 44, width: 790, height: 615 },
  { id: "ai-lab", title: "AI Lab — Experiments & Vibe Coding", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 320, y: 34, width: 810, height: 650 },
  { id: "workshop", title: "The Workshop — Hands-On Archive", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 330, y: 48, width: 780, height: 610 },
  { id: "ie-browser", title: "Internet Explorer 98 — Social Portals", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 300, y: 34, width: 800, height: 645 },
  { id: "notepad", title: "Notepad — MINDSTRINGS.TXT", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 340, y: 54, width: 760, height: 590 },
  { id: "recycle-bin", title: "Recycle Bin — Lessons Learned", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 350, y: 60, width: 720, height: 575 },
  { id: "contact", title: "Contact — Reach Armaan", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 355, y: 42, width: 700, height: 620 },
  { id: "terminal", title: "MS-DOS Prompt — C:\\ARMAAN>", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 340, y: 68, width: 720, height: 500 },
  { id: "display", title: "Display Properties — Desktop & Wallpaper", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 380, y: 48, width: 620, height: 600 },
  { id: "photo-viewer", title: "Imaging — Archive Photo Viewer", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 345, y: 44, width: 740, height: 580 },
];

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function DesktopOS() {
  const [booting, setBooting] = useState(true);
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(20);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>("my-computer");
  const [startOpen, setStartOpen] = useState(false);
  const [ieTab, setIeTab] = useState<SocialProfile["id"]>("linkedin");
  const [wallpaperId, setWallpaperId] = useState<string>("sf-y2k");
  const [customWallpaperUrl, setCustomWallpaperUrl] = useState<string | null>(null);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [showArtifacts, setShowArtifacts] = useState(true);
  const [showStickyNote, setShowStickyNote] = useState(true);
  const [screensaverActive, setScreensaverActive] = useState(false);
  const [bsodActive, setBsodActive] = useState(false);
  const [dialog, setDialog] = useState<RetroDialogState | null>(null);
  const [toastIndex, setToastIndex] = useState<number | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const konamiBuffer = useRef<string[]>([]);

  // Adapt initial window placement cleanly to screen size (and show Pocket Home Screen on mobile)
  useEffect(() => {
    try {
      if (sessionStorage.getItem("typedmindstrings_booted") === "1") {
        setBooting(false);
      }
    } catch {
      // ignore
    }

    if (typeof window !== "undefined") {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw < 768) {
        // Mobile: start on spacious Pocket Desktop home instead of immediately covering screen
        setWindows((prev) =>
          prev.map((w) => (w.id === "my-computer" ? { ...w, isOpen: false } : w))
        );
        setActiveWindowId(null);
      } else {
        // Desktop: size and position My Computer comfortably between left rail and right showcase
        const hasRightCol = vw >= 1360;
        const leftRailWidth = 324;
        const rightRailWidth = hasRightCol ? 332 : 24;
        const availW = vw - leftRailWidth - rightRailWidth;
        const targetW = Math.min(768, Math.max(580, availW - 24));
        const targetH = Math.min(755, Math.max(560, vh - 96));
        const targetX = leftRailWidth + Math.max(12, Math.floor((availW - targetW) / 2));
        const targetY = Math.max(18, Math.min(28, Math.floor((vh - 56 - targetH) / 2)));

        setWindows((prev) =>
          prev.map((w) =>
            w.id === "my-computer"
              ? { ...w, x: targetX, y: targetY, width: targetW, height: targetH }
              : {
                  ...w,
                  width: Math.min(w.width, vw - 60),
                  height: Math.min(w.height, vh - 96),
                }
          )
        );
      }
    }
  }, []);

  // Gentle notification balloon on desktop
  useEffect(() => {
    if (booting) return;
    const t = setTimeout(() => {
      if (typeof window !== "undefined" && window.innerWidth >= 1024) {
        setToastIndex(0);
      }
    }, 5500);
    return () => clearTimeout(t);
  }, [booting]);

  // Idle screensaver (2 minutes of inactivity)
  useEffect(() => {
    if (booting || screensaverActive || bsodActive) return;
    let idleTimer: ReturnType<typeof setTimeout>;
    const reset = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setScreensaverActive(true), 120000);
    };
    reset();
    window.addEventListener("pointermove", reset);
    window.addEventListener("keydown", reset);
    window.addEventListener("pointerdown", reset);
    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("pointermove", reset);
      window.removeEventListener("keydown", reset);
      window.removeEventListener("pointerdown", reset);
    };
  }, [booting, screensaverActive, bsodActive]);

  // Konami Code + Escape handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (bsodActive) {
        setBsodActive(false);
        return;
      }
      if (e.key === "Escape") {
        setStartOpen(false);
        setContextMenu(null);
      }
      konamiBuffer.current = [...konamiBuffer.current, e.key].slice(-KONAMI.length);
      if (
        konamiBuffer.current.length === KONAMI.length &&
        konamiBuffer.current.every((k, i) => k.toLowerCase() === KONAMI[i].toLowerCase())
      ) {
        retroSound.play("startup");
        setDialog({
          title: "CHEAT CODE UNLOCKED",
          message: "Konami Code detected! +99 Curiosity Points awarded.",
          detail: "Armaan approves. Now go build something cool and Ship, Ship, Ship!",
          variant: "info",
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bsodActive]);

  const finishBoot = useCallback(() => {
    setBooting(false);
    try {
      sessionStorage.setItem("typedmindstrings_booted", "1");
    } catch {
      // ignore
    }
    retroSound.play("startup");
  }, []);

  const focusWindow = useCallback((id: AppId) => {
    setTopZ((z) => {
      const nextZ = z + 1;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, isMinimized: false, zIndex: nextZ } : w
        )
      );
      return nextZ;
    });
    setActiveWindowId(id);
    setStartOpen(false);
    setContextMenu(null);
  }, []);

  const openApp = useCallback((id: AppId, socialTab?: SocialProfile["id"]) => {
    retroSound.play("open");
    if (id === "ie-browser" && socialTab) {
      setIeTab(socialTab);
    }
    setTopZ((z) => {
      const nextZ = z + 1;
      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;
          const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
          const vh = typeof window !== "undefined" ? window.innerHeight : 900;
          const clampedW = Math.min(w.width, vw - 36);
          const clampedH = Math.min(w.height, vh - 88);
          const safeX = Math.max(18, Math.min(w.x, vw - clampedW - 18));
          const safeY = Math.max(18, Math.min(w.y, vh - clampedH - 68));
          return {
            ...w,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
            width: clampedW,
            height: clampedH,
            x: safeX,
            y: safeY,
          };
        })
      );
      return nextZ;
    });
    setActiveWindowId(id);
    setStartOpen(false);
    setContextMenu(null);
  }, []);

  const closeWindow = useCallback((id: AppId) => {
    retroSound.play("close");
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false, isMinimized: false } : w))
    );
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    retroSound.play("minimize");
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const toggleMaximize = useCallback((id: AppId) => {
    retroSound.play("click");
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  }, []);

  const moveWindow = useCallback((id: AppId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const handleTaskbarWindowClick = (id: AppId) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;
    if (activeWindowId === id && !win.isMinimized) {
      minimizeWindow(id);
    } else {
      retroSound.play("click");
      focusWindow(id);
    }
  };

  const toggleSound = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    retroSound.muted = next;
    if (!next) retroSound.play("notify");
  };

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("section, button, footer, a")) return;
    e.preventDefault();
    setStartOpen(false);
    setContextMenu({
      x: Math.min(e.clientX, window.innerWidth - 230),
      y: Math.min(e.clientY, window.innerHeight - 230),
    });
  };

  const triggerRecycleError = () => {
    retroSound.play("error");
    setDialog({
      title: "Error Deleting File",
      message: "Cannot delete 'Wait_Until_Its_Perfect.doc': Access is denied.",
      detail:
        "Make sure the lessons learned are not currently in use by ARMAAN.EXE and try again (never).",
      variant: "error",
    });
  };

  const triggerDiagnosticsError = () => {
    retroSound.play("notify");
    setDialog({
      title: "System Diagnostics Complete",
      message: "All systems nominal: Curiosity 100%, Spam Shield Active, Coffee Level Low.",
      detail: "Tip: Open MS-DOS Prompt and type 'bsod' if you want to see something dramatic.",
      variant: "info",
    });
  };

  const triggerShutdown = () => {
    retroSound.play("notify");
    setDialog({
      title: "Shut Down TYPEDMINDSTRINGS 98",
      message: "It is now safe to close your browser tab...",
      detail:
        "Just kidding — stay and poke around! Or book 30 minutes on Armaan's calendar before you head out.",
      variant: "warning",
    });
  };

  const renderWallpaperBg = () => {
    if (wallpaperId === "custom" && customWallpaperUrl) {
      return (
        <div
          className="fixed inset-0 bg-cover bg-center transition-all duration-300"
          style={{ backgroundImage: `url(${customWallpaperUrl})` }}
        />
      );
    }
    if (wallpaperId === "sf-y2k") {
      return (
        <div
          className="fixed inset-0 bg-cover bg-center transition-all duration-300"
          style={{ backgroundImage: "url(/images/sf-y2k-wallpaper.jpg)" }}
        />
      );
    }
    return (
      <div
        className={`fixed inset-0 wallpaper-${wallpaperId} transition-all duration-300`}
      />
    );
  };

  const renderWindowContent = (id: AppId) => {
    switch (id) {
      case "my-computer":
        return (
          <MyComputerWindow
            onOpenApp={(target, socialTab) => openApp(target, socialTab)}
            onTriggerError={triggerDiagnosticsError}
          />
        );
      case "work":
        return <WorkWindow />;
      case "projects":
        return <ProjectsWindow />;
      case "ai-lab":
        return <AiLabWindow />;
      case "workshop":
        return <WorkshopWindow />;
      case "ie-browser":
        return <InternetExplorerWindow initialTab={ieTab} />;
      case "notepad":
        return <NotepadWindow />;
      case "recycle-bin":
        return <RecycleBinWindow onAttemptEmpty={triggerRecycleError} />;
      case "contact":
        return <ContactWindow />;
      case "terminal":
        return (
          <TerminalWindow
            onOpenApp={(target) => openApp(target)}
            onTriggerBsod={() => {
              retroSound.play("error");
              setBsodActive(true);
            }}
            onTriggerScreensaver={() => setScreensaverActive(true)}
            onToggleSound={toggleSound}
          />
        );
      case "display":
        return (
          <DisplayPropertiesWindow
            wallpaperId={wallpaperId}
            customWallpaperUrl={customWallpaperUrl}
            crtEnabled={crtEnabled}
            showArtifacts={showArtifacts}
            onSelectWallpaper={(id) => {
              retroSound.play("click");
              setWallpaperId(id);
            }}
            onUploadCustomWallpaper={(url) => {
              retroSound.play("notify");
              setCustomWallpaperUrl(url);
              setWallpaperId("custom");
            }}
            onToggleCrt={() => setCrtEnabled((v) => !v)}
            onToggleArtifacts={() => setShowArtifacts((v) => !v)}
            onTriggerScreensaver={() => setScreensaverActive(true)}
          />
        );
      case "photo-viewer":
        return <PhotoViewerWindow />;
    }
  };

  const isAppActive = (icon: DesktopIconConfig) => {
    if (icon.appId === "ie-browser" && icon.socialTab) {
      return activeWindowId === "ie-browser" && ieTab === icon.socialTab;
    }
    return activeWindowId === icon.appId;
  };

  return (
    <div
      onContextMenu={handleDesktopContextMenu}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).dataset.desktopCanvas === "true") {
          setStartOpen(false);
          setContextMenu(null);
        }
      }}
      className="relative w-screen h-[100dvh] overflow-hidden"
    >
      {/* Wallpaper Layer */}
      {renderWallpaperBg()}

      {/* Desktop Canvas */}
      <main
        data-desktop-canvas="true"
        className="relative w-full h-[calc(100dvh-56px)] overflow-y-auto md:overflow-hidden"
      >
        {/* ================= MOBILE POCKET OS HOME SCREEN (<768px) ================= */}
        <div className="md:hidden p-4 pb-10 space-y-5">
          {/* Mobile Welcome Card */}
          <div className="win-window-frame p-4 bg-[#f5efe4] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-pixel text-[11px] px-2 py-0.5 bg-[#113cb0] text-[#c5ff4a]">
                ARMAAN&apos;S COMPUTER
              </span>
              <span className="font-mono-retro text-[12px] text-[#5c5246]">San Francisco</span>
            </div>
            <div>
              <h1 className="font-pixel text-xl text-[#1e1812]">{PROFILE.name}</h1>
              <p className="text-[14px] font-semibold text-[#b85c38] mt-0.5">{PROFILE.role}</p>
            </div>
            <p className="text-[14.5px] text-[#3a322a] leading-relaxed">
              {PROFILE.startMenuBlurb}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => openApp("my-computer")}
                className="win-btn-primary px-4 py-2 text-[13.5px] font-semibold"
              >
                Open Full Bio →
              </button>
              <a
                href={PROFILE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn px-4 py-2 text-[13.5px] font-semibold text-[#113cb0]"
              >
                📅 Book Time ↗
              </a>
            </div>
          </div>

          {/* Mobile Primary Apps Grid */}
          <div className="space-y-2.5">
            <div className="font-pixel text-[11px] uppercase tracking-wider px-2 py-1 inline-block bg-[#fdfbf6]/90 border border-[#7d7365] text-[#1e1812]">
              01 // Explore
            </div>
            <div className="grid grid-cols-2 gap-3">
              {PRIMARY_ICONS.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => openApp(icon.appId, icon.socialTab)}
                  className="win-btn p-3.5 flex items-center gap-3 text-left"
                >
                  <PixelIcon type={icon.iconType} size={38} className="shrink-0" />
                  <span className="text-[14.5px] font-bold text-[#1e1812] leading-tight">
                    {icon.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Socials Grid */}
          <div className="space-y-2.5">
            <div className="font-pixel text-[11px] uppercase tracking-wider px-2 py-1 inline-block bg-[#fdfbf6]/90 border border-[#7d7365] text-[#1e1812]">
              02 // Social Profiles
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {SOCIAL_ICONS.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => openApp(icon.appId, icon.socialTab)}
                  className="win-btn p-3 flex items-center gap-2.5 text-left"
                >
                  <PixelIcon type={icon.iconType} size={30} className="shrink-0" />
                  <span className="text-[14px] font-semibold text-[#1e1812]">{icon.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Utilities */}
          <div className="grid grid-cols-3 gap-2.5">
            {UTILITY_ICONS.map((icon) => (
              <button
                key={icon.id}
                type="button"
                onClick={() => openApp(icon.appId)}
                className="win-btn p-3 flex flex-col items-center gap-1.5 text-center"
              >
                <PixelIcon type={icon.iconType} size={32} />
                <span className="text-[13px] font-semibold text-[#1e1812]">{icon.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ================= DESKTOP LEFT EXPLORER DOCK (>=768px) ================= */}
        <aside
          aria-label="Desktop Applications"
          className="hidden md:flex fixed left-5 top-5 bottom-[72px] z-[5] w-[294px] flex-col gap-4 overflow-y-auto win-scroll pr-1"
        >
          {/* Section 1: Core Worlds */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1e1812]/85 text-[#f3ede2] font-pixel text-[10.5px] tracking-wider">
              <span className="text-[#c5ff4a]">01</span>
              <span>EXPLORE</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {PRIMARY_ICONS.map((icon) => {
                const active = isAppActive(icon);
                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => openApp(icon.appId, icon.socialTab)}
                    className={`group p-3 flex flex-col items-center justify-center gap-2 text-center transition-all duration-150 ${
                      active
                        ? "win-btn-primary"
                        : "win-btn bg-[#faf6ee]/95 hover:-translate-y-0.5 hover:border-[#113cb0]"
                    }`}
                  >
                    <div className="transition-transform duration-150 group-hover:scale-110">
                      <PixelIcon type={icon.iconType} size={46} />
                    </div>
                    <span className="text-[13.5px] font-bold leading-tight">
                      {icon.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Social Profiles */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1e1812]/85 text-[#f3ede2] font-pixel text-[10.5px] tracking-wider">
              <span className="text-[#1fc7ff]">02</span>
              <span>SOCIALS</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SOCIAL_ICONS.map((icon) => {
                const active = isAppActive(icon);
                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => openApp(icon.appId, icon.socialTab)}
                    className={`group px-2.5 py-2.5 flex items-center gap-2 text-left transition-all duration-150 ${
                      active
                        ? "win-btn-primary"
                        : "win-btn bg-[#faf6ee]/95 hover:-translate-y-0.5 hover:border-[#113cb0]"
                    }`}
                  >
                    <PixelIcon type={icon.iconType} size={24} className="shrink-0" />
                    <span className="text-[13px] font-bold whitespace-nowrap">{icon.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: System & Tools */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1e1812]/85 text-[#f3ede2] font-pixel text-[10.5px] tracking-wider">
              <span className="text-[#f5c84b]">03</span>
              <span>TOOLS</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {UTILITY_ICONS.map((icon) => {
                const active = isAppActive(icon);
                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => openApp(icon.appId)}
                    className={`group py-2.5 px-1.5 flex flex-col items-center gap-1.5 text-center transition-all duration-150 ${
                      active
                        ? "win-btn-primary"
                        : "win-btn bg-[#faf6ee]/95 hover:-translate-y-0.5 hover:border-[#113cb0]"
                    }`}
                  >
                    <PixelIcon type={icon.iconType} size={30} />
                    <span className="text-[12.5px] font-bold leading-tight">{icon.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ================= DESKTOP RIGHT VISUAL SHOWCASE COLUMN (>=1360px) ================= */}
        {showArtifacts && (
          <aside
            aria-label="Desktop Archive Artifacts"
            className="hidden min-[1360px]:flex fixed right-6 top-6 z-[4] w-[300px] flex-col gap-5"
          >
            {/* Prominent Framed Archival Polaroid */}
            <motion.div
              whileHover={{ rotate: 0, y: -3 }}
              initial={{ opacity: 0, rotate: -1.4, y: 10 }}
              animate={{ opacity: 1, rotate: -1.4, y: 0 }}
              transition={{ duration: 0.22 }}
              className="bg-[#fdfbf6] border-2 border-[#29221b] shadow-[7px_8px_0_rgba(34,28,22,0.22)] p-3 pb-3.5"
            >
              <button
                type="button"
                onClick={() => openApp("photo-viewer")}
                className="block w-full text-left group"
              >
                <div className="overflow-hidden border-2 border-[#7d7365]">
                  <img
                    src="/images/retro-desk.jpg"
                    alt="Armaan's San Francisco desk archive"
                    className="w-full h-[175px] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono-retro text-[12px] font-bold text-[#1e1812]">
                      SF_DESK_98.JPG
                    </div>
                    <div className="text-[12.5px] text-[#5c5246]">
                      San Francisco Studio Archive
                    </div>
                  </div>
                  <span className="win-btn px-2.5 py-1 text-[12px] font-semibold text-[#113cb0] shrink-0">
                    Gallery ↗
                  </span>
                </div>
              </button>
            </motion.div>

            {/* Spacious, Readable Sticky Note */}
            {showStickyNote && (
              <motion.div
                initial={{ opacity: 0, rotate: 1, y: 10 }}
                animate={{ opacity: 1, rotate: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.05 }}
                className="bg-[#f9ea9f] border-2 border-[#7d7365] shadow-[6px_7px_0_rgba(34,28,22,0.2)] p-4"
              >
                <div className="flex items-center justify-between border-b-2 border-[#dbc874] pb-2 mb-2.5">
                  <span className="font-pixel text-[11px] text-[#5c4e1f]">
                    📌 NOTE_TO_VISITOR.TXT
                  </span>
                  <button
                    type="button"
                    aria-label="Dismiss note"
                    onClick={() => setShowStickyNote(false)}
                    className="text-base font-bold text-[#5c4e1f] hover:text-[#1e1812] leading-none px-1"
                  >
                    ×
                  </button>
                </div>
                <p className="text-[14px] leading-relaxed text-[#332c16] font-medium">
                  Welcome to my computer! Single-click any icon to explore, drag windows anywhere,
                  or test your own photo as the wallpaper.
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="font-pixel text-[11px] text-[#b85c38]">
                    — Ship, Ship, Ship!
                  </span>
                  <button
                    type="button"
                    onClick={() => openApp("display")}
                    className="win-btn px-2.5 py-1 text-[12px] font-semibold text-[#1e1812]"
                  >
                    🎨 Wallpaper
                  </button>
                </div>
              </motion.div>
            )}

            {/* Clean Retro Audio Deck (No overlapping watermark!) */}
            <div className="bg-[#1e1b17] border-2 border-[#7d7365] shadow-[6px_7px_0_rgba(34,28,22,0.24)] p-3.5 text-[#c5ff4a] font-mono-retro">
              <div className="flex items-center justify-between text-[11px] text-[#a89f91] mb-1.5">
                <span className="font-pixel text-[10px] text-[#1fc7ff]">NOW PLAYING</span>
                <span>YOUTUBE MUSIC</span>
              </div>
              <div className="text-[14.5px] font-semibold text-[#fffefb] truncate">
                ♫ {PROFILE.playlistTitle}
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="flex items-end gap-[3px] h-4" aria-hidden="true">
                  {[55, 85, 40, 100, 70, 45, 90, 60].map((h, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${h}%` }}
                      className="w-1.5 bg-[#c5ff4a]/90 block"
                    />
                  ))}
                </div>
                <a
                  href={PROFILE.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12.5px] font-semibold text-[#c5ff4a] hover:underline"
                >
                  Listen ↗
                </a>
              </div>
            </div>
          </aside>
        )}

        {/* ================= OPEN APPLICATION WINDOWS ================= */}
        <AnimatePresence>
          {windows.map((win) => (
            <WindowFrame
              key={win.id}
              win={win}
              isActive={activeWindowId === win.id}
              iconType={APP_ICON_MAP[win.id]}
              statusLeft={
                win.id === "ie-browser"
                  ? "Connected · IE 98 Social Portals"
                  : win.id === "terminal"
                  ? "C:\\ARMAAN> Type 'help' for commands"
                  : "Welcome to Armaan's Computer · Drag titlebar to move"
              }
              statusRight={
                win.id === "my-computer"
                  ? "San Francisco, CA"
                  : "TYPEDMINDSTRINGS 98"
              }
              onFocus={() => focusWindow(win.id)}
              onClose={() => closeWindow(win.id)}
              onMinimize={() => minimizeWindow(win.id)}
              onToggleMaximize={() => toggleMaximize(win.id)}
              onMove={(x, y) => moveWindow(win.id, x, y)}
            >
              {renderWindowContent(win.id)}
            </WindowFrame>
          ))}
        </AnimatePresence>

        {/* Right-Click Desktop Context Menu */}
        <AnimatePresence>
          {contextMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{ left: contextMenu.x, top: contextMenu.y }}
              className="win-window-frame fixed z-[970] w-60 p-1.5 text-[13.5px] font-medium"
            >
              <button
                type="button"
                onClick={() => openApp("display")}
                className="w-full text-left px-3 py-2 hover:bg-[#1442b8] hover:text-[#fffefb]"
              >
                🎨 Wallpaper &amp; Display...
              </button>
              <button
                type="button"
                onClick={() => openApp("terminal")}
                className="w-full text-left px-3 py-2 hover:bg-[#1442b8] hover:text-[#fffefb]"
              >
                &gt;_ Open MS-DOS Prompt
              </button>
              <div className="my-1 border-t border-[#c9bfb0]" />
              <button
                type="button"
                onClick={() => {
                  setCrtEnabled((v) => !v);
                  setContextMenu(null);
                }}
                className="w-full text-left px-3 py-2 hover:bg-[#1442b8] hover:text-[#fffefb]"
              >
                {crtEnabled ? "✓ CRT Scanline Filter" : "Enable CRT Scanline Filter"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScreensaverActive(true);
                  setContextMenu(null);
                }}
                className="w-full text-left px-3 py-2 hover:bg-[#1442b8] hover:text-[#fffefb]"
              >
                ✨ Launch Screensaver
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* System Notification Balloon */}
        <AnimatePresence>
          {toastIndex !== null && !booting && (
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="win-window-frame fixed right-6 bottom-[72px] z-[850] w-80 max-w-[calc(100vw-24px)] p-1"
            >
              <div className="bg-[#fbf3d5] p-3.5 text-[#1e1812]">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-pixel text-[11px] text-[#113cb0]">
                    💡 {SYSTEM_NOTIFICATIONS[toastIndex].title}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setToastIndex((i) =>
                          i === null ? 0 : (i + 1) % SYSTEM_NOTIFICATIONS.length
                        )
                      }
                      className="font-mono-retro text-[11.5px] font-semibold underline text-[#5c5246]"
                    >
                      Next
                    </button>
                    <button
                      type="button"
                      onClick={() => setToastIndex(null)}
                      className="text-base font-bold leading-none px-1 hover:bg-[#e6dfd2]"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <p className="text-[13px] leading-relaxed text-[#3a322a]">
                  {SYSTEM_NOTIFICATIONS[toastIndex].body}
                </p>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </main>

      {/* Start Menu */}
      <AnimatePresence>
        {startOpen && (
          <StartMenu
            onOpenApp={(id) => openApp(id)}
            onTriggerScreensaver={() => setScreensaverActive(true)}
            onRestart={() => {
              setBooting(true);
              setStartOpen(false);
            }}
            onShutdown={triggerShutdown}
            onClose={() => setStartOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Bottom Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        startOpen={startOpen}
        soundMuted={soundMuted}
        crtEnabled={crtEnabled}
        iconMap={APP_ICON_MAP}
        onToggleStart={() => {
          retroSound.play("click");
          setStartOpen((v) => !v);
          setContextMenu(null);
        }}
        onSelectWindow={handleTaskbarWindowClick}
        onToggleSound={toggleSound}
        onToggleCrt={() => setCrtEnabled((v) => !v)}
        onOpenScreensaver={() => setScreensaverActive(true)}
        onQuickOpen={(id) => openApp(id)}
        onClockEasterEgg={() => {
          retroSound.play("error");
          setBsodActive(true);
        }}
      />

      {/* Optional Subtle CRT Scanlines */}
      {crtEnabled && <div className="crt-overlay fixed inset-0 z-[920]" />}

      {/* Retro Error / Info Modal */}
      <AnimatePresence>
        {dialog && <RetroDialog dialog={dialog} onClose={() => setDialog(null)} />}
      </AnimatePresence>

      {/* Screensaver */}
      <AnimatePresence>
        {screensaverActive && (
          <Screensaver onDismiss={() => setScreensaverActive(false)} />
        )}
      </AnimatePresence>

      {/* Friendly BSOD Easter Egg */}
      <AnimatePresence>
        {bsodActive && <BsodOverlay onDismiss={() => setBsodActive(false)} />}
      </AnimatePresence>

      {/* Windows 98 Startup Sequence */}
      <AnimatePresence>
        {booting && <StartupScreen onComplete={finishBoot} />}
      </AnimatePresence>
    </div>
  );
}

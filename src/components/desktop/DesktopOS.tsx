"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PROFILE,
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

const DESKTOP_ICONS: DesktopIconConfig[] = [
  { id: "ic-computer", label: "My Computer", appId: "my-computer", iconType: "computer", col: 0, row: 0 },
  { id: "ic-work", label: "WORK.EXE", appId: "work", iconType: "work", col: 0, row: 1 },
  { id: "ic-projects", label: "Projects", appId: "projects", iconType: "folder", col: 0, row: 2 },
  { id: "ic-ai", label: "AI Lab", appId: "ai-lab", iconType: "ai-lab", col: 0, row: 3 },
  { id: "ic-workshop", label: "The Workshop", appId: "workshop", iconType: "workshop", col: 0, row: 4 },

  { id: "ic-ie", label: "Internet Explorer", appId: "ie-browser", iconType: "ie", col: 1, row: 0 },
  { id: "ic-linkedin", label: "LinkedIn", appId: "ie-browser", iconType: "linkedin", socialTab: "linkedin", col: 1, row: 1 },
  { id: "ic-twitter", label: "X / Twitter", appId: "ie-browser", iconType: "twitter", socialTab: "twitter", col: 1, row: 2 },
  { id: "ic-threads", label: "Threads", appId: "ie-browser", iconType: "threads", socialTab: "threads", col: 1, row: 3 },
  { id: "ic-instagram", label: "Instagram", appId: "ie-browser", iconType: "instagram", socialTab: "instagram", col: 1, row: 4 },

  { id: "ic-notepad", label: "Notepad", appId: "notepad", iconType: "notepad", col: 2, row: 0 },
  { id: "ic-contact", label: "Contact", appId: "contact", iconType: "contact", col: 2, row: 1 },
  { id: "ic-terminal", label: "MS-DOS Prompt", appId: "terminal", iconType: "terminal", col: 2, row: 2 },
  { id: "ic-recycle", label: "Recycle Bin", appId: "recycle-bin", iconType: "recycle", col: 2, row: 3 },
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
  { id: "my-computer", title: "My Computer — Armaan Shahanshah", isOpen: true, isMinimized: false, isMaximized: false, zIndex: 12, x: 382, y: 36, width: 660, height: 565 },
  { id: "work", title: "WORK.EXE — PM & Trust & Safety", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 320, y: 52, width: 700, height: 525 },
  { id: "projects", title: "C:\\ARMAAN\\PROJECTS", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 340, y: 68, width: 700, height: 505 },
  { id: "ai-lab", title: "AI Lab — Experiments & Vibe Coding", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 360, y: 46, width: 720, height: 540 },
  { id: "workshop", title: "The Workshop — Hands-On Archive", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 350, y: 74, width: 680, height: 500 },
  { id: "ie-browser", title: "Internet Explorer 98 — Social Portals", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 300, y: 42, width: 740, height: 570 },
  { id: "notepad", title: "Notepad — MINDSTRINGS.TXT", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 375, y: 92, width: 660, height: 470 },
  { id: "recycle-bin", title: "Recycle Bin — Lessons Learned", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 365, y: 102, width: 620, height: 465 },
  { id: "contact", title: "Contact — Reach Armaan", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 390, y: 68, width: 600, height: 515 },
  { id: "terminal", title: "MS-DOS Prompt — C:\\ARMAAN>", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 355, y: 112, width: 620, height: 420 },
  { id: "display", title: "Display Properties — Desktop & Wallpaper", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 400, y: 76, width: 520, height: 520 },
  { id: "photo-viewer", title: "Imaging — Archive Photo Viewer", isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10, x: 375, y: 62, width: 640, height: 480 },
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

function getDefaultIconPositions(): Record<string, { x: number; y: number }> {
  const map: Record<string, { x: number; y: number }> = {};
  DESKTOP_ICONS.forEach((ic) => {
    map[ic.id] = {
      x: 18 + ic.col * 116,
      y: 18 + ic.row * 114,
    };
  });
  return map;
}

export function DesktopOS() {
  const [booting, setBooting] = useState(true);
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(20);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>("my-computer");
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [iconPositions, setIconPositions] = useState<Record<string, { x: number; y: number }>>(
    getDefaultIconPositions
  );
  const [startOpen, setStartOpen] = useState(false);
  const [ieTab, setIeTab] = useState<SocialProfile["id"]>("linkedin");
  const [wallpaperId, setWallpaperId] = useState<string>("sf-y2k");
  const [customWallpaperUrl, setCustomWallpaperUrl] = useState<string | null>(null);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [soundMuted, setSoundMuted] = useState(false);
  const [showArtifacts, setShowArtifacts] = useState(true);
  const [showStickyNote, setShowStickyNote] = useState(true);
  const [screensaverActive, setScreensaverActive] = useState(false);
  const [bsodActive, setBsodActive] = useState(false);
  const [dialog, setDialog] = useState<RetroDialogState | null>(null);
  const [toastIndex, setToastIndex] = useState<number | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const iconDragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);
  const konamiBuffer = useRef<string[]>([]);

  // Skip boot on repeat visits in the same session, and clamp initial window on small screens
  useEffect(() => {
    try {
      if (sessionStorage.getItem("typedmindstrings_booted") === "1") {
        setBooting(false);
      }
    } catch {
      // ignore
    }

    // Center welcome window nicely on current viewport
    if (typeof window !== "undefined") {
      const vw = window.innerWidth;
      if (vw < 1100 && vw >= 768) {
        setWindows((prev) =>
          prev.map((w) =>
            w.id === "my-computer"
              ? { ...w, x: Math.max(120, Math.floor((vw - w.width) / 2)), y: 36 }
              : w
          )
        );
      }
    }
  }, []);

  // Gentle notification toast after desktop opens
  useEffect(() => {
    if (booting) return;
    const t = setTimeout(() => {
      setToastIndex(0);
    }, 3800);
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

  // Konami Code Easter Egg + Escape to close BSOD/menus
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

  const focusWindow = useCallback(
    (id: AppId) => {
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
    },
    []
  );

  const openApp = useCallback(
    (id: AppId, socialTab?: SocialProfile["id"]) => {
      retroSound.play("open");
      if (id === "ie-browser" && socialTab) {
        setIeTab(socialTab);
      }
      setTopZ((z) => {
        const nextZ = z + 1;
        setWindows((prev) =>
          prev.map((w) => {
            if (w.id !== id) return w;
            // Clamp inside current viewport so it's always reachable
            const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
            const vh = typeof window !== "undefined" ? window.innerHeight : 800;
            const safeX = Math.max(16, Math.min(w.x, vw - w.width - 16));
            const safeY = Math.max(12, Math.min(w.y, vh - w.height - 54));
            return {
              ...w,
              isOpen: true,
              isMinimized: false,
              zIndex: nextZ,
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
    },
    []
  );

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

  const handleIconPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    icon: DesktopIconConfig
  ) => {
    setSelectedIconId(icon.id);
    setStartOpen(false);
    setContextMenu(null);

    if (window.innerWidth < 768) return;
    const pos = iconPositions[icon.id] ?? { x: 16, y: 16 };
    e.currentTarget.setPointerCapture(e.pointerId);
    iconDragRef.current = {
      id: icon.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false,
    };
  };

  const handleIconPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = iconDragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      drag.moved = true;
      const nextX = Math.max(8, Math.min(window.innerWidth - 96, drag.origX + dx));
      const nextY = Math.max(8, Math.min(window.innerHeight - 125, drag.origY + dy));
      setIconPositions((prev) => ({
        ...prev,
        [drag.id]: { x: nextX, y: nextY },
      }));
    }
  };

  const handleIconPointerUp = (
    e: React.PointerEvent<HTMLButtonElement>,
    icon: DesktopIconConfig
  ) => {
    if (iconDragRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      iconDragRef.current = null;
    } else if (window.innerWidth < 768) {
      // Touch / mobile: single tap opens immediately
      openApp(icon.appId, icon.socialTab);
    }
  };

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("section, button, footer")) return;
    e.preventDefault();
    setStartOpen(false);
    setContextMenu({
      x: Math.min(e.clientX, window.innerWidth - 210),
      y: Math.min(e.clientY, window.innerHeight - 210),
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
            onOpenApp={(target) => openApp(target)}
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

  return (
    <div
      onContextMenu={handleDesktopContextMenu}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).dataset.desktopCanvas === "true") {
          setSelectedIconId(null);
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
        className="relative w-full h-[calc(100dvh-42px)] overflow-y-auto md:overflow-hidden"
      >
        {/* Subtle Y2K Desktop Watermark (Bottom Right above Taskbar) */}
        <div className="hidden lg:block fixed right-4 bottom-14 z-[1] text-right pointer-events-none select-none bg-[#ece5d8]/88 px-2.5 py-1 border border-[#7a7062]/55 shadow-sm">
          <div className="font-pixel text-[10px] text-[#1038a8]">
            {PROFILE.osName}
          </div>
          <div className="font-mono-retro text-[10px] text-[#3a322a] mt-0.5">
            Right-click desktop for wallpapers · Double-click icons
          </div>
        </div>

        {/* Desktop Icons: Free-Positioned Draggable on Desktop, Clean Grid on Mobile */}
        <div className="md:hidden grid grid-cols-3 sm:grid-cols-4 gap-3.5 p-4 pb-20">
          {DESKTOP_ICONS.map((icon) => (
            <button
              key={icon.id}
              type="button"
              onClick={() => openApp(icon.appId, icon.socialTab)}
              className="flex flex-col items-center gap-2 p-2 rounded-none active:bg-[#1545c2]/30"
            >
              <div className="drop-shadow-[2px_3px_0_rgba(34,28,22,0.38)]">
                <PixelIcon type={icon.iconType} size={50} />
              </div>
              <span className="text-[12.5px] font-semibold leading-tight text-center px-2 py-0.5 bg-[#fbf8f1]/95 text-[#1c1610] border border-[#5c5246]/70 shadow-[1px_2px_0_rgba(34,28,22,0.2)]">
                {icon.label}
              </span>
            </button>
          ))}
        </div>

        {/* Desktop Mode Icons (Draggable & Double-Clickable) */}
        <div className="hidden md:block">
          {DESKTOP_ICONS.map((icon) => {
            const pos = iconPositions[icon.id] ?? { x: 18, y: 18 };
            const isSelected = selectedIconId === icon.id;
            return (
              <button
                key={icon.id}
                type="button"
                style={{ left: pos.x, top: pos.y }}
                onPointerDown={(e) => handleIconPointerDown(e, icon)}
                onPointerMove={handleIconPointerMove}
                onPointerUp={(e) => handleIconPointerUp(e, icon)}
                onDoubleClick={() => openApp(icon.appId, icon.socialTab)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") openApp(icon.appId, icon.socialTab);
                }}
                className="fixed z-[5] w-[108px] flex flex-col items-center gap-1.5 p-1 group focus:outline-none"
              >
                <div
                  className={`transition-transform duration-100 group-hover:scale-105 ${
                    isSelected ? "brightness-95" : ""
                  } drop-shadow-[2px_3px_0_rgba(34,28,22,0.42)]`}
                >
                  <PixelIcon type={icon.iconType} size={54} />
                </div>
                <span
                  className={`text-[13px] font-semibold tracking-[-0.01em] leading-snug text-center px-2 py-[3px] max-w-full break-words ${
                    isSelected
                      ? "bg-[#1545c2] text-[#fffdf8] outline outline-1 outline-dotted outline-[#c5ff4a] shadow-[1px_2px_0_rgba(34,28,22,0.3)]"
                      : "bg-[#fbf8f1]/95 text-[#1c1610] border border-[#5c5246]/70 shadow-[1px_2px_0_rgba(34,28,22,0.22)] group-hover:bg-[#fffdf8]"
                  }`}
                >
                  {icon.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Desktop Archive Artifacts (Desktop only so mobile stays clean) */}
        {showArtifacts && (
          <div className="hidden xl:block">
            {/* Warm Sticky Note */}
            {showStickyNote && (
              <motion.div
                drag
                dragMomentum={false}
                initial={{ opacity: 0, rotate: 1.5, y: 8 }}
                animate={{ opacity: 1, rotate: 1.5, y: 0 }}
                className="fixed right-7 top-6 z-[4] w-56 bg-[#f7e79c] border-2 border-[#7a7062] shadow-[5px_6px_0_rgba(34,28,22,0.22)] p-3 cursor-grab active:cursor-grabbing"
              >
                <div className="flex items-center justify-between border-b border-[#d4c274] pb-1 mb-2">
                  <span className="font-pixel text-[9px] text-[#5c4e1f]">
                    STICKY_NOTE.TXT
                  </span>
                  <button
                    type="button"
                    aria-label="Close sticky note"
                    onClick={() => setShowStickyNote(false)}
                    className="text-xs font-bold text-[#5c4e1f] hover:text-[#221c16]"
                  >
                    ×
                  </button>
                </div>
                <p className="font-mono-retro text-[11px] leading-relaxed text-[#3a321a]">
                  Welcome to my computer! Drag windows, test your own wallpaper in Display, or
                  open <strong>MS-DOS</strong> &amp; type <code>help</code>.
                </p>
                <p className="font-pixel text-[10px] text-[#b85c38] mt-2">
                  — Ship, Ship, Ship!
                </p>
              </motion.div>
            )}

            {/* Floating Retro Polaroid Photo File */}
            <motion.div
              drag
              dragMomentum={false}
              initial={{ opacity: 0, rotate: -2.5 }}
              animate={{ opacity: 1, rotate: -2.5 }}
              onDoubleClick={() => openApp("photo-viewer")}
              className="fixed right-12 top-56 z-[4] w-48 bg-[#fbf8f1] border-2 border-[#2b241d] shadow-[6px_7px_0_rgba(34,28,22,0.22)] p-2 pb-3 cursor-grab active:cursor-grabbing"
            >
              <img
                src="/images/retro-desk.jpg"
                alt="Floating SF Desk Polaroid"
                className="w-full h-32 object-cover border border-[#7a7062] pointer-events-none"
              />
              <div className="mt-2 flex items-center justify-between font-mono-retro text-[10px] text-[#5c5246]">
                <span>SF_DESK_98.JPG</span>
                <button
                  type="button"
                  onClick={() => openApp("photo-viewer")}
                  className="text-[#1038a8] underline"
                >
                  Open
                </button>
              </div>
            </motion.div>

            {/* Mini Winamp-style Playlist Chip */}
            <motion.div
              drag
              dragMomentum={false}
              className="fixed right-8 bottom-24 z-[4] w-56 bg-[#1e1b17] border-2 border-[#7a7062] shadow-[4px_5px_0_rgba(34,28,22,0.25)] p-2 text-[#c5ff4a] font-mono-retro cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center justify-between text-[9px] text-[#9e9383] mb-1">
                <span>WINAMP_MINI</span>
                <span className="text-[#1fc7ff]">128 KBPS</span>
              </div>
              <div className="text-[11px] truncate">♫ {PROFILE.playlistTitle}</div>
              <a
                href={PROFILE.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-1 text-[10px] text-[#fbf8f1] underline hover:text-[#c5ff4a]"
              >
                Open on YouTube Music ↗
              </a>
            </motion.div>
          </div>
        )}

        {/* Open Application Windows */}
        <AnimatePresence>
          {windows.map((win) => (
            <WindowFrame
              key={win.id}
              win={win}
              isActive={activeWindowId === win.id}
              iconType={APP_ICON_MAP[win.id]}
              statusLeft={
                win.id === "ie-browser"
                  ? "Connected · 56Kbps Archive Modem"
                  : win.id === "terminal"
                  ? "C:\\ARMAAN> Ready for input"
                  : "Welcome to Armaan's Computer"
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
              className="win-window-frame fixed z-[970] w-52 p-1 text-xs"
            >
              <button
                type="button"
                onClick={() => {
                  setIconPositions(getDefaultIconPositions());
                  setContextMenu(null);
                  retroSound.play("click");
                }}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#1545c2] hover:text-[#fffdf8]"
              >
                Arrange Icons Automatically
              </button>
              <button
                type="button"
                onClick={() => openApp("display")}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#1545c2] hover:text-[#fffdf8]"
              >
                Wallpaper &amp; Display Properties...
              </button>
              <button
                type="button"
                onClick={() => openApp("terminal")}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#1545c2] hover:text-[#fffdf8]"
              >
                Open MS-DOS Prompt
              </button>
              <div className="my-1 border-t border-[#b7ad9d]" />
              <button
                type="button"
                onClick={() => {
                  setCrtEnabled((v) => !v);
                  setContextMenu(null);
                }}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#1545c2] hover:text-[#fffdf8]"
              >
                {crtEnabled ? "✓ CRT Scanline Filter" : "Enable CRT Scanline Filter"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScreensaverActive(true);
                  setContextMenu(null);
                }}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#1545c2] hover:text-[#fffdf8]"
              >
                Launch Screensaver ✨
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
              className="win-window-frame fixed right-3 bottom-14 z-[850] w-72 max-w-[calc(100vw-24px)] p-[3px]"
            >
              <div className="bg-[#f9f1d0] p-2.5 text-[#221c16]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-pixel text-[10px] text-[#1038a8]">
                    💡 {SYSTEM_NOTIFICATIONS[toastIndex].title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setToastIndex((i) =>
                          i === null ? 0 : (i + 1) % SYSTEM_NOTIFICATIONS.length
                        )
                      }
                      className="font-mono-retro text-[10px] underline text-[#5c5246]"
                    >
                      Next
                    </button>
                    <button
                      type="button"
                      onClick={() => setToastIndex(null)}
                      className="text-xs font-bold leading-none px-1 hover:bg-[#e2dacd]"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <p className="text-[11px] leading-snug text-[#3a322a]">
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

      {/* Subtle CRT Scanlines & Phosphor Vignette */}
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

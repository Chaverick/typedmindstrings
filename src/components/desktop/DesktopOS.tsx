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

interface SidebarAppConfig extends DesktopIconConfig {
  subtitle: string;
}

const PRIMARY_APPS: SidebarAppConfig[] = [
  { id: "ic-computer", label: "My Computer", subtitle: "About Armaan", appId: "my-computer", iconType: "computer", col: 0, row: 0 },
  { id: "ic-work", label: "WORK.EXE", subtitle: "YouTube Trust & Safety", appId: "work", iconType: "work", col: 0, row: 1 },
  { id: "ic-projects", label: "Projects", subtitle: "Apps & GitHub builds", appId: "projects", iconType: "folder", col: 0, row: 2 },
  { id: "ic-ai", label: "AI Lab", subtitle: "Prototypes & vibe coding", appId: "ai-lab", iconType: "ai-lab", col: 0, row: 3 },
  { id: "ic-workshop", label: "The Workshop", subtitle: "Pottery & hands-on", appId: "workshop", iconType: "workshop", col: 0, row: 4 },
  { id: "ic-notepad", label: "Notepad", subtitle: "Notes & mindstrings", appId: "notepad", iconType: "notepad", col: 0, row: 5 },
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

const APP_META: Array<{ id: AppId; title: string; cascadeIdx: number }> = [
  { id: "my-computer", title: "My Computer — Armaan Shahanshah", cascadeIdx: 0 },
  { id: "work", title: "WORK.EXE — PM & Trust & Safety", cascadeIdx: 1 },
  { id: "projects", title: "C:\\ARMAAN\\PROJECTS", cascadeIdx: 2 },
  { id: "ai-lab", title: "AI Lab — Experiments & Vibe Coding", cascadeIdx: 1 },
  { id: "workshop", title: "The Workshop — Hands-On Archive", cascadeIdx: 2 },
  { id: "ie-browser", title: "Internet Explorer 98 — Social Portals", cascadeIdx: 1 },
  { id: "notepad", title: "Notepad — MINDSTRINGS.TXT", cascadeIdx: 2 },
  { id: "recycle-bin", title: "Recycle Bin — Lessons Learned", cascadeIdx: 2 },
  { id: "contact", title: "Contact — Reach Armaan", cascadeIdx: 1 },
  { id: "terminal", title: "MS-DOS Prompt — C:\\ARMAAN>", cascadeIdx: 2 },
  { id: "display", title: "Display Properties — Desktop & Wallpaper", cascadeIdx: 1 },
  { id: "photo-viewer", title: "Imaging — Archive Photo Viewer", cascadeIdx: 1 },
];

/** Computes generous, viewport-filling window geometry so windows NEVER look tiny on wide monitors */
function computeWorkspaceWindowRect(vw: number, vh: number, cascadeIdx = 0) {
  const leftRail = vw >= 1024 ? 304 : 268;
  const taskbarH = 56;
  const rightMargin = vw >= 1600 ? 44 : 24;
  const topMargin = 20;
  const bottomMargin = 22;

  const availW = Math.max(600, vw - leftRail - rightMargin);
  const availH = Math.max(520, vh - taskbarH - topMargin - bottomMargin);

  // Fill ~94-98% of the workspace right of the left rail (capped cleanly on ultrawides)
  const width = Math.min(1440, Math.round(availW - cascadeIdx * 18));
  const height = Math.min(940, Math.round(availH - cascadeIdx * 16));

  // Center gracefully inside the workspace area to the right of the left rail
  const x = leftRail + Math.max(0, Math.floor((availW - width) / 2)) + cascadeIdx * 10;
  const y = topMargin + Math.max(0, Math.floor((availH - height) / 2)) + cascadeIdx * 8;

  return { x, y, width, height };
}

function buildInitialWindows(vw = 1440, vh = 900): WindowState[] {
  return APP_META.map((meta) => {
    const rect = computeWorkspaceWindowRect(vw, vh, meta.cascadeIdx);
    return {
      id: meta.id,
      title: meta.title,
      isOpen: meta.id === "my-computer",
      isMinimized: false,
      isMaximized: false,
      zIndex: meta.id === "my-computer" ? 12 : 10,
      ...rect,
    };
  });
}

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
  const [windows, setWindows] = useState<WindowState[]>(() => buildInitialWindows(1440, 900));
  const [topZ, setTopZ] = useState(20);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>("my-computer");
  const [startOpen, setStartOpen] = useState(false);
  const [ieTab, setIeTab] = useState<SocialProfile["id"]>("linkedin");
  const [wallpaperId, setWallpaperId] = useState<string>("sf-y2k");
  const [customWallpaperUrl, setCustomWallpaperUrl] = useState<string | null>(null);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [showArtifacts, setShowArtifacts] = useState(true);
  const [screensaverActive, setScreensaverActive] = useState(false);
  const [bsodActive, setBsodActive] = useState(false);
  const [dialog, setDialog] = useState<RetroDialogState | null>(null);
  const [toastIndex, setToastIndex] = useState<number | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const konamiBuffer = useRef<string[]>([]);

  // Size windows dynamically to the user's real viewport on mount & resize
  useEffect(() => {
    try {
      if (sessionStorage.getItem("typedmindstrings_booted") === "1") {
        setBooting(false);
      }
    } catch {
      // ignore
    }

    const syncToViewport = (isInitial: boolean) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw < 768) {
        if (isInitial) {
          setWindows((prev) =>
            prev.map((w) => (w.id === "my-computer" ? { ...w, isOpen: false } : w))
          );
          setActiveWindowId(null);
        }
        return;
      }

      setWindows((prev) =>
        prev.map((w) => {
          const meta = APP_META.find((m) => m.id === w.id);
          const rect = computeWorkspaceWindowRect(vw, vh, meta?.cascadeIdx ?? 0);
          return { ...w, ...rect };
        })
      );
    };

    syncToViewport(true);
    const onResize = () => syncToViewport(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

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
      const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
      const vh = typeof window !== "undefined" ? window.innerHeight : 900;
      const meta = APP_META.find((m) => m.id === id);
      const freshRect = computeWorkspaceWindowRect(vw, vh, meta?.cascadeIdx ?? 0);

      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;
          return {
            ...w,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
            ...(w.isOpen ? {} : freshRect),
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

  const anyVisibleWindow = windows.some((w) => w.isOpen && !w.isMinimized);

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
          <div className="win-window-frame p-5 bg-[#fffefb] space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-pixel text-[11px] px-2.5 py-0.5 bg-[#103bb5] text-[#c5ff4a]">
                ARMAAN&apos;S COMPUTER
              </span>
              <span className="font-mono-retro text-[12.5px] text-[#52493f]">San Francisco</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#171310]">{PROFILE.name}</h1>
              <p className="text-[15px] font-bold text-[#b4532e] mt-0.5">{PROFILE.role}</p>
            </div>
            <p className="text-[15.5px] text-[#2f2821] leading-relaxed">
              {PROFILE.startMenuBlurb}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openApp("my-computer")}
                className="win-btn-primary px-4 py-2.5 text-[14.5px] font-semibold"
              >
                Open Full Bio →
              </button>
              <a
                href={PROFILE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="win-btn px-4 py-2.5 text-[14.5px] font-semibold text-[#103bb5]"
              >
                📅 Book Time ↗
              </a>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-[12.5px] font-bold uppercase tracking-wider px-2.5 py-1 inline-block bg-[#171310] text-[#fffefb]">
              01 · Explore
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {PRIMARY_APPS.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => openApp(icon.appId, icon.socialTab)}
                  className="win-btn p-3.5 flex items-center gap-3.5 text-left"
                >
                  <PixelIcon type={icon.iconType} size={36} className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[16px] font-bold text-[#171310] leading-tight">
                      {icon.label}
                    </div>
                    <div className="text-[13.5px] text-[#52493f] mt-0.5">{icon.subtitle}</div>
                  </div>
                  <span className="text-lg font-bold text-[#103bb5]">→</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-[12.5px] font-bold uppercase tracking-wider px-2.5 py-1 inline-block bg-[#171310] text-[#fffefb]">
              02 · Social Profiles
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {SOCIAL_ICONS.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => openApp(icon.appId, icon.socialTab)}
                  className="win-btn p-3 flex items-center gap-2.5 text-left"
                >
                  <PixelIcon type={icon.iconType} size={28} className="shrink-0" />
                  <span className="text-[14.5px] font-bold text-[#171310]">{icon.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {UTILITY_ICONS.map((icon) => (
              <button
                key={icon.id}
                type="button"
                onClick={() => openApp(icon.appId)}
                className="win-btn p-3 flex flex-col items-center gap-1.5 text-center"
              >
                <PixelIcon type={icon.iconType} size={30} />
                <span className="text-[13.5px] font-bold text-[#171310]">{icon.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ================= DESKTOP LEFT EXPLORER RAIL (>=768px) ================= */}
        <aside
          aria-label="Desktop Navigation"
          className="hidden md:flex fixed left-5 top-5 bottom-[72px] z-[5] w-[240px] lg:w-[268px] flex-col gap-4 overflow-y-auto win-scroll pr-1"
        >
          {/* Section 1: Core Worlds (Spacious single-column rows — zero truncation!) */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#171310]/90 text-[#fffefb] text-[11.5px] font-bold tracking-wider uppercase">
              <span className="text-[#c5ff4a]">01</span>
              <span>Explore</span>
            </div>
            <div className="flex flex-col gap-2">
              {PRIMARY_APPS.map((icon) => {
                const active = isAppActive(icon);
                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => openApp(icon.appId, icon.socialTab)}
                    className={`group px-3.5 py-2.5 flex items-center gap-3 text-left transition-all duration-150 ${
                      active
                        ? "win-btn-primary"
                        : "win-btn bg-[#fffefb]/95 hover:translate-x-0.5"
                    }`}
                  >
                    <PixelIcon type={icon.iconType} size={32} className="shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-bold leading-tight truncate">
                        {icon.label}
                      </div>
                      <div
                        className={`text-[12.5px] truncate mt-0.5 ${
                          active ? "text-[#d7e5ff]" : "text-[#52493f]"
                        }`}
                      >
                        {icon.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Social Profiles */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#171310]/90 text-[#fffefb] text-[11.5px] font-bold tracking-wider uppercase">
              <span className="text-[#1fc7ff]">02</span>
              <span>Socials</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SOCIAL_ICONS.map((icon) => {
                const active = isAppActive(icon);
                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => openApp(icon.appId, icon.socialTab)}
                    className={`px-2.5 py-2.5 flex items-center gap-2 text-left transition-all ${
                      active ? "win-btn-primary" : "win-btn bg-[#fffefb]/95"
                    }`}
                  >
                    <PixelIcon type={icon.iconType} size={22} className="shrink-0" />
                    <span className="text-[13.5px] font-bold truncate">{icon.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Tools */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#171310]/90 text-[#fffefb] text-[11.5px] font-bold tracking-wider uppercase">
              <span className="text-[#f5c84b]">03</span>
              <span>Tools</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {UTILITY_ICONS.map((icon) => {
                const active = isAppActive(icon);
                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => openApp(icon.appId)}
                    className={`py-2.5 px-1 flex flex-col items-center gap-1 text-center transition-all ${
                      active ? "win-btn-primary" : "win-btn bg-[#fffefb]/95"
                    }`}
                  >
                    <PixelIcon type={icon.iconType} size={26} />
                    <span className="text-[12.5px] font-bold leading-tight">{icon.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ================= DESKTOP WALLPAPER STAGE (VISIBLE WHEN WINDOWS MINIMIZED) ================= */}
        {showArtifacts && !anyVisibleWindow && (
          <div className="hidden md:flex fixed left-[310px] right-8 top-10 bottom-24 z-[3] items-center justify-center pointer-events-none">
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-7 max-w-3xl">
              <motion.div
                whileHover={{ rotate: 0, y: -4 }}
                initial={{ opacity: 0, rotate: -1.5, scale: 0.96 }}
                animate={{ opacity: 1, rotate: -1.5, scale: 1 }}
                className="w-80 bg-[#fffefb] border-2 border-[#1e1914] shadow-[8px_10px_0_rgba(23,19,16,0.2)] p-3.5"
              >
                <button
                  type="button"
                  onClick={() => openApp("photo-viewer")}
                  className="block w-full text-left"
                >
                  <img
                    src="/images/retro-desk.jpg"
                    alt="San Francisco Studio Archive"
                    className="w-full h-48 object-cover border border-[#857b6e]"
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <div className="text-[15px] font-bold text-[#171310]">SF Desk Archive</div>
                      <div className="font-mono-retro text-[12px] text-[#52493f]">
                        SF_DESK_98.JPG
                      </div>
                    </div>
                    <span className="win-btn px-3 py-1 text-[13px] font-semibold text-[#103bb5]">
                      Open ↗
                    </span>
                  </div>
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, rotate: 1.5, scale: 0.96 }}
                animate={{ opacity: 1, rotate: 1.5, scale: 1 }}
                className="w-80 bg-[#fbf0b3] border-2 border-[#857b6e] shadow-[8px_10px_0_rgba(23,19,16,0.18)] p-5 space-y-3"
              >
                <div className="font-mono-retro text-[12px] font-bold text-[#5c4e1f]">
                  📌 ARMAAN&apos;S DESKTOP
                </div>
                <p className="text-[16px] leading-relaxed text-[#2c2512] font-medium">
                  All windows minimized! Enjoy the San Francisco Y2K wallpaper — or click any app
                  on the left to dive back in.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => openApp("my-computer")}
                    className="win-btn-primary px-3.5 py-2 text-[13.5px] font-semibold"
                  >
                    Open My Computer
                  </button>
                  <button
                    type="button"
                    onClick={() => openApp("display")}
                    className="win-btn px-3.5 py-2 text-[13.5px] font-semibold"
                  >
                    🎨 Wallpaper
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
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
                  : "Drag titlebar to reposition · Double-click titlebar to maximize"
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
              className="win-window-frame fixed z-[970] w-60 p-1.5 text-[14px] font-semibold"
            >
              <button
                type="button"
                onClick={() => openApp("display")}
                className="w-full text-left px-3 py-2 hover:bg-[#103bb5] hover:text-[#ffffff]"
              >
                🎨 Wallpaper &amp; Display...
              </button>
              <button
                type="button"
                onClick={() => openApp("terminal")}
                className="w-full text-left px-3 py-2 hover:bg-[#103bb5] hover:text-[#ffffff]"
              >
                &gt;_ Open MS-DOS Prompt
              </button>
              <div className="my-1 border-t border-[#d3cabd]" />
              <button
                type="button"
                onClick={() => {
                  setCrtEnabled((v) => !v);
                  setContextMenu(null);
                }}
                className="w-full text-left px-3 py-2 hover:bg-[#103bb5] hover:text-[#ffffff]"
              >
                {crtEnabled ? "✓ CRT Scanline Filter" : "Enable CRT Scanline Filter"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScreensaverActive(true);
                  setContextMenu(null);
                }}
                className="w-full text-left px-3 py-2 hover:bg-[#103bb5] hover:text-[#ffffff]"
              >
                ✨ Launch Screensaver
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Optional Notification Balloon */}
        <AnimatePresence>
          {toastIndex !== null && !booting && (
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="win-window-frame fixed right-6 bottom-[72px] z-[850] w-80 max-w-[calc(100vw-24px)] p-1"
            >
              <div className="bg-[#fbf3d5] p-3.5 text-[#171310]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[13px] font-bold text-[#103bb5]">
                    💡 {SYSTEM_NOTIFICATIONS[toastIndex].title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setToastIndex(null)}
                    className="text-base font-bold leading-none px-1 hover:bg-[#ebe5da]"
                  >
                    ×
                  </button>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[#2f2821]">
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

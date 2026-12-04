"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { WindowState } from "@/lib/windowTypes";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface WindowFrameProps {
  win: WindowState;
  isActive: boolean;
  iconType: Parameters<typeof PixelIcon>[0]["type"];
  statusLeft?: string;
  statusRight?: string;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}

export function WindowFrame({
  win,
  isActive,
  iconType,
  statusLeft = "Ready",
  statusRight = "TYPEDMINDSTRINGS 98",
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: WindowFrameProps) {
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    winX: number;
    winY: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  if (!win.isOpen || win.isMinimized) return null;

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus();
    if (win.isMaximized || window.innerWidth < 768) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      winX: win.x,
      winY: win.y,
    };
  };

  const handleTitlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.pointerX;
    const dy = e.clientY - dragStartRef.current.pointerY;
    const maxX = Math.max(0, window.innerWidth - 220);
    const maxY = Math.max(0, window.innerHeight - 110);
    const nextX = Math.min(maxX, Math.max(-win.width + 220, dragStartRef.current.winX + dx));
    const nextY = Math.min(maxY, Math.max(0, dragStartRef.current.winY + dy));
    onMove(nextX, nextY);
  };

  const handleTitlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    dragStartRef.current = null;
    setIsDragging(false);
  };

  return (
    <motion.section
      aria-label={win.title}
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 16 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onPointerDown={onFocus}
      style={{
        zIndex: win.zIndex,
        ...(win.isMaximized
          ? {
              left: 0,
              top: 0,
              width: "100vw",
              height: "calc(100dvh - 56px)",
            }
          : {
              left: win.x,
              top: win.y,
              width: win.width,
              height: win.height,
            }),
      }}
      className={`win-window-frame fixed flex flex-col p-1 max-md:!left-0 max-md:!top-0 max-md:!w-screen max-md:!h-[calc(100dvh-56px)] ${
        isDragging ? "select-none" : ""
      }`}
    >
      {/* Spacious Titlebar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onDoubleClick={onToggleMaximize}
        className={`flex items-center justify-between gap-3 px-3 py-2 touch-none ${
          isActive ? "win-titlebar-active" : "win-titlebar-inactive"
        } ${!win.isMaximized ? "md:cursor-grab active:md:cursor-grabbing" : ""}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Mobile quick back button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="md:hidden win-btn px-2 py-0.5 text-xs font-semibold text-[#1e1812] shrink-0"
          >
            ← Back
          </button>
          <PixelIcon type={iconType} size={22} className="shrink-0" />
          <span className="font-pixel text-[13px] tracking-wide truncate leading-none pt-[1px]">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="win-btn w-[26px] h-[25px] flex items-end justify-center pb-[5px]"
          >
            <span className="w-[10px] h-[2.5px] bg-[#1e1812] block" />
          </button>
          <button
            type="button"
            aria-label={`Maximize ${win.title}`}
            title={win.isMaximized ? "Restore" : "Maximize"}
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize();
            }}
            className="win-btn hidden md:flex w-[26px] h-[25px] items-center justify-center"
          >
            <span className="w-[11px] h-[10px] border-[1.5px] border-[#1e1812] border-t-[3px] block" />
          </button>
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            title="Close"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="win-btn w-[26px] h-[25px] flex items-center justify-center text-[15px] font-bold leading-none"
          >
            ×
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-[#e6dfd2] p-2">
        {children}
      </div>

      {/* Spacious, Readable Status Bar */}
      <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-0.5 text-[12px] font-mono-retro text-[#584f44]">
        <div className="win-sunken-soft px-2.5 py-1 flex-1 truncate">{statusLeft}</div>
        <div className="win-sunken-soft px-2.5 py-1 shrink-0 hidden sm:block">
          {statusRight}
        </div>
      </div>
    </motion.section>
  );
}

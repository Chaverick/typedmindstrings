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
    const maxX = Math.max(0, window.innerWidth - 260);
    const maxY = Math.max(0, window.innerHeight - 120);
    const nextX = Math.min(maxX, Math.max(-win.width + 260, dragStartRef.current.winX + dx));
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
      data-feedback-region={win.title}
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 14 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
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
      className={`win-window-frame fixed flex flex-col p-1.5 max-md:!left-0 max-md:!top-0 max-md:!w-screen max-md:!h-[calc(100dvh-56px)] ${
        isDragging ? "select-none" : ""
      }`}
    >
      {/* Clean, High-Legibility Titlebar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onDoubleClick={onToggleMaximize}
        className={`flex items-center justify-between gap-3 px-3.5 py-2.5 touch-none ${
          isActive ? "win-titlebar-active" : "win-titlebar-inactive"
        } ${!win.isMaximized ? "md:cursor-grab active:md:cursor-grabbing" : ""}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="md:hidden win-btn px-2.5 py-1 text-[13px] font-bold text-[#171310] shrink-0"
          >
            ← Back
          </button>
          <PixelIcon type={iconType} size={24} className="shrink-0" />
          <span className="text-[15px] font-bold tracking-tight truncate leading-none">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            title="Minimize to Desktop"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="win-btn w-[28px] h-[27px] flex items-end justify-center pb-[5px]"
          >
            <span className="w-[11px] h-[2.5px] bg-[#171310] block" />
          </button>
          <button
            type="button"
            aria-label={`Maximize ${win.title}`}
            title={win.isMaximized ? "Restore window size" : "Maximize full screen"}
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize();
            }}
            className="win-btn hidden md:flex w-[28px] h-[27px] items-center justify-center"
          >
            <span className="w-[12px] h-[11px] border-[1.5px] border-[#171310] border-t-[3px] block" />
          </button>
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            title="Close"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="win-btn w-[28px] h-[27px] flex items-center justify-center text-[16px] font-bold leading-none"
          >
            ×
          </button>
        </div>
      </div>

      {/* Expansive Content Body */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-[#ebe5da] p-2">
        {children}
      </div>

      {/* Subtle, Readable Status Strip */}
      <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-0.5 text-[12.5px] font-medium text-[#52493f]">
        <div className="truncate">{statusLeft}</div>
        <div className="font-mono-retro text-[12px] shrink-0 hidden sm:block text-[#6a6054]">
          {statusRight}
        </div>
      </div>
    </motion.section>
  );
}

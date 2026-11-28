"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { WindowState } from "@/lib/windowTypes";
import { PixelIcon } from "@/components/ui/PixelIcons";

interface WindowFrameProps {
  win: WindowState;
  isActive: boolean;
  iconType: Parameters<typeof PixelIcon>[0]["type"];
  menuItems?: string[];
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
  menuItems = ["File", "Edit", "View", "Help"],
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
    // Ignore clicks on window control buttons or when maximized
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
    const maxX = Math.max(0, window.innerWidth - 180);
    const maxY = Math.max(0, window.innerHeight - 90);
    const nextX = Math.min(maxX, Math.max(-win.width + 180, dragStartRef.current.winX + dx));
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
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 16 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      onPointerDown={onFocus}
      style={{
        zIndex: win.zIndex,
        ...(win.isMaximized
          ? {
              left: 0,
              top: 0,
              width: "100vw",
              height: "calc(100dvh - 42px)",
            }
          : {
              left: win.x,
              top: win.y,
              width: win.width,
              height: win.height,
            }),
      }}
      className={`win-window-frame fixed flex flex-col p-[3px] max-md:!left-0 max-md:!top-0 max-md:!w-screen max-md:!h-[calc(100dvh-42px)] ${
        isDragging ? "select-none" : ""
      }`}
    >
      {/* Titlebar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onDoubleClick={onToggleMaximize}
        className={`flex items-center justify-between gap-2 px-1.5 py-1 touch-none ${
          isActive ? "win-titlebar-active" : "win-titlebar-inactive"
        } ${!win.isMaximized ? "md:cursor-grab active:md:cursor-grabbing" : ""}`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <PixelIcon type={iconType} size={16} className="shrink-0" />
          <span className="font-pixel text-[11px] tracking-wide truncate leading-none pt-[1px]">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-[3px] shrink-0">
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="win-btn w-[19px] h-[18px] flex items-end justify-center pb-[3px] text-[10px] font-bold leading-none"
          >
            <span className="w-[8px] h-[2px] bg-[#221c16] block" />
          </button>
          <button
            type="button"
            aria-label={`Maximize ${win.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize();
            }}
            className="win-btn hidden md:flex w-[19px] h-[18px] items-center justify-center"
          >
            <span className="w-[9px] h-[8px] border border-[#221c16] border-t-[2px] block" />
          </button>
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="win-btn w-[19px] h-[18px] flex items-center justify-center text-[11px] font-bold leading-none"
          >
            ×
          </button>
        </div>
      </div>

      {/* Classic Menu Bar */}
      {menuItems.length > 0 && (
        <div className="flex items-center gap-1 px-1.5 py-[2px] border-b border-[#c4baab] text-[11px] text-[#3a322a] bg-[#e2dacd]">
          {menuItems.map((item) => (
            <span
              key={item}
              className="px-1.5 py-[1px] hover:bg-[#1545c2] hover:text-[#fffdf8] transition-colors"
            >
              <span className="underline">{item[0]}</span>
              {item.slice(1)}
            </span>
          ))}
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-[#e2dacd] p-1">
        {children}
      </div>

      {/* Classic Status Bar */}
      <div className="flex items-center justify-between gap-2 px-1 pt-[2px] text-[11px] font-mono-retro text-[#584f44]">
        <div className="win-sunken-soft px-2 py-[1px] flex-1 truncate">{statusLeft}</div>
        <div className="win-sunken-soft px-2 py-[1px] shrink-0 hidden sm:block">
          {statusRight}
        </div>
      </div>
    </motion.section>
  );
}

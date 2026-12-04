"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE, SOCIAL_PROFILES } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import type { AppId } from "@/lib/windowTypes";

interface TerminalWindowProps {
  onOpenApp: (id: AppId) => void;
  onTriggerBsod: () => void;
  onTriggerScreensaver: () => void;
  onToggleSound: () => void;
}

interface Line {
  type: "cmd" | "out" | "accent";
  text: string;
}

const WELCOME: Line[] = [
  { type: "accent", text: "TYPEDMINDSTRINGS(R) MS-DOS Prompt [Version 98.2026]" },
  { type: "out", text: "(C) Armaan Shahanshah · San Francisco, CA." },
  { type: "out", text: 'Type "help" to see available commands.' },
  { type: "out", text: "" },
];

const APP_ALIASES: Record<string, AppId> = {
  computer: "my-computer",
  about: "my-computer",
  work: "work",
  projects: "projects",
  ai: "ai-lab",
  ailab: "ai-lab",
  workshop: "workshop",
  ie: "ie-browser",
  browser: "ie-browser",
  socials: "ie-browser",
  notepad: "notepad",
  notes: "notepad",
  recycle: "recycle-bin",
  contact: "contact",
  display: "display",
  wallpaper: "display",
};

export function TerminalWindow({
  onOpenApp,
  onTriggerBsod,
  onTriggerScreensaver,
  onToggleSound,
}: TerminalWindowProps) {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    const nextLines: Line[] = [{ type: "cmd", text: `C:\\ARMAAN> ${trimmed}` }];

    if (cmd === "clear" || cmd === "cls") {
      setLines(WELCOME);
      return;
    }

    if (cmd === "help") {
      nextLines.push(
        { type: "accent", text: "Available Commands:" },
        { type: "out", text: "  whoami         — Quick summary of Armaan" },
        { type: "out", text: "  dir / ls       — List mounted desktop apps" },
        { type: "out", text: "  open <app>     — Launch app (work, projects, ai, workshop, ie, notepad, contact, display)" },
        { type: "out", text: "  projects       — Print public builds from GitHub" },
        { type: "out", text: "  socials        — Print all social links" },
        { type: "out", text: "  ship           — Print operating philosophy" },
        { type: "out", text: "  screensaver    — Start retro starfield screensaver" },
        { type: "out", text: "  sound          — Toggle retro audio mute" },
        { type: "out", text: "  bsod           — Do NOT run this command :)" },
        { type: "out", text: "  clear          — Clear terminal output" }
      );
    } else if (cmd === "whoami") {
      nextLines.push(
        { type: "accent", text: `${PROFILE.name} — ${PROFILE.role}` },
        { type: "out", text: `Location: ${PROFILE.location}` },
        { type: "out", text: PROFILE.startMenuBlurb }
      );
    } else if (cmd === "dir" || cmd === "ls") {
      nextLines.push(
        { type: "out", text: " Volume in drive C is TYPEDMINDSTRINGS" },
        { type: "out", text: "  MY_COMPUTER.SYS    WORK.EXE        PROJECTS/" },
        { type: "out", text: "  AI_LAB/            WORKSHOP/       IEXPLORE.EXE" },
        { type: "out", text: "  NOTEPAD.EXE        RECYCLE.BIN     CONTACT.EML" }
      );
    } else if (cmd === "projects") {
      PROJECTS.forEach((p) => {
        nextLines.push({
          type: "out",
          text: `  [${p.status}] ${p.fileName.padEnd(20)} — ${p.title} (${p.year})`,
        });
      });
    } else if (cmd === "socials") {
      SOCIAL_PROFILES.forEach((s) => {
        nextLines.push({
          type: "out",
          text: `  ${s.name.padEnd(14)} ${s.url}`,
        });
      });
    } else if (cmd === "ship") {
      nextLines.push({
        type: "accent",
        text: ">>> SHIP, SHIP, SHIP! Done and weird beats perfect and invisible.",
      });
    } else if (cmd === "open") {
      const target = arg ? APP_ALIASES[arg] : undefined;
      if (target) {
        onOpenApp(target);
        nextLines.push({ type: "accent", text: `Launching ${target}...` });
      } else {
        nextLines.push({
          type: "out",
          text: "Usage: open <work|projects|ai|workshop|ie|notepad|recycle|contact|display>",
        });
      }
    } else if (cmd === "screensaver") {
      onTriggerScreensaver();
      nextLines.push({ type: "accent", text: "Engaging starfield screensaver..." });
    } else if (cmd === "sound") {
      onToggleSound();
      nextLines.push({ type: "accent", text: "Toggled system audio." });
    } else if (cmd === "bsod") {
      onTriggerBsod();
      nextLines.push({ type: "accent", text: "Triggering friendly Blue Screen..." });
    } else if (cmd === "date") {
      nextLines.push({ type: "out", text: new Date().toString() });
    } else {
      nextLines.push({
        type: "out",
        text: `Bad command or file name: "${cmd}". Type "help" for commands.`,
      });
    }

    setLines((prev) => [...prev, ...nextLines, { type: "out", text: "" }]);
    setHistory((prev) => [trimmed, ...prev]);
    setHistIdx(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(history.length - 1, histIdx + 1);
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx > 0) {
        const nextIdx = histIdx - 1;
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistIdx(-1);
        setInput("");
      }
    }
  };

  return (
    <div className="win-sunken flex-1 min-h-0 bg-[#141210] text-[#e6dfd2] font-mono-retro text-[14px] p-4 flex flex-col overflow-hidden selectable-text">
      <div className="flex-1 overflow-y-auto win-scroll space-y-1 pr-1">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className={`whitespace-pre-wrap break-words leading-relaxed ${
              line.type === "accent"
                ? "text-[#c5ff4a]"
                : line.type === "cmd"
                ? "text-[#1fc7ff]"
                : "text-[#e2dacd]"
            }`}
          >
            {line.text || "\u00A0"}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-[#2d2720] mt-2">
        <span className="text-[#c5ff4a] font-semibold shrink-0">C:\ARMAAN&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          aria-label="MS-DOS Command Input"
          placeholder="type help, whoami, open ai, or bsod..."
          className="flex-1 bg-transparent text-[#fffefb] outline-none font-mono-retro text-[14px] placeholder:text-[#786e60]"
        />
      </div>
    </div>
  );
}

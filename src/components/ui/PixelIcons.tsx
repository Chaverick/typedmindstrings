"use client";

import React from "react";
import type { DesktopIconConfig } from "@/lib/windowTypes";

interface PixelIconProps {
  type: DesktopIconConfig["iconType"] | "display" | "photo" | "win-flag";
  size?: number;
  className?: string;
}

export function PixelIcon({ type, size = 36, className = "" }: PixelIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className,
    style: { imageRendering: "pixelated" as const },
  };

  switch (type) {
    case "win-flag":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="11" height="10" fill="#D95338" stroke="#1E1812" strokeWidth="1.5" />
          <rect x="16" y="4" width="12" height="10" fill="#70B642" stroke="#1E1812" strokeWidth="1.5" />
          <rect x="3" y="17" width="11" height="10" fill="#2368E8" stroke="#1E1812" strokeWidth="1.5" />
          <rect x="16" y="16" width="12" height="10" fill="#F2B830" stroke="#1E1812" strokeWidth="1.5" />
        </svg>
      );

    case "computer":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="24" height="17" fill="#E6DEC8" stroke="#221C16" strokeWidth="2" />
          <rect x="7" y="7" width="18" height="11" fill="#1847B8" stroke="#221C16" strokeWidth="1.5" />
          <rect x="9" y="9" width="6" height="2" fill="#C5FF4A" />
          <rect x="9" y="12" width="11" height="2" fill="#8CC4FF" />
          <rect x="12" y="21" width="8" height="3" fill="#B5AA99" stroke="#221C16" strokeWidth="1.5" />
          <rect x="6" y="24" width="20" height="4" fill="#DCD2BE" stroke="#221C16" strokeWidth="2" />
          <rect x="21" y="25.5" width="2" height="1.5" fill="#46C956" />
        </svg>
      );

    case "work":
      return (
        <svg {...common}>
          <rect x="11" y="4" width="10" height="4" fill="#B85C38" stroke="#221C16" strokeWidth="2" />
          <rect x="3" y="8" width="26" height="19" fill="#C97B4B" stroke="#221C16" strokeWidth="2" />
          <rect x="3" y="15" width="26" height="3" fill="#8C4828" />
          <rect x="13" y="13" width="6" height="6" fill="#F2C85B" stroke="#221C16" strokeWidth="1.5" />
          <rect x="6" y="10" width="4" height="2" fill="#F5E6D3" />
        </svg>
      );

    case "folder":
      return (
        <svg {...common}>
          <path d="M3 8 H13 L15 11 H29 V26 H3 Z" fill="#E5B95C" stroke="#221C16" strokeWidth="2" />
          <path d="M4 13 H28 V25 H4 Z" fill="#F2CD77" />
          <rect x="6" y="15" width="10" height="2" fill="#FFF7DF" />
          <rect x="6" y="19" width="16" height="2" fill="#B88732" />
        </svg>
      );

    case "ai-lab":
      return (
        <svg {...common}>
          <path d="M12 4 H20 V11 L27 24 V27 H5 V24 L12 11 Z" fill="#E9E2D4" stroke="#221C16" strokeWidth="2" />
          <path d="M8 21 L12 15 H20 L24 21 V25 H8 Z" fill="#1847B8" />
          <rect x="11" y="20" width="3" height="3" fill="#C5FF4A" />
          <rect x="17" y="18" width="2" height="2" fill="#1FC7FF" />
          <rect x="14" y="23" width="2" height="2" fill="#C5FF4A" />
          <rect x="10" y="3" width="12" height="2" fill="#221C16" />
        </svg>
      );

    case "workshop":
      return (
        <svg {...common}>
          <rect x="5" y="16" width="22" height="11" rx="2" fill="#C6714B" stroke="#221C16" strokeWidth="2" />
          <rect x="7" y="14" width="18" height="4" fill="#E0946E" stroke="#221C16" strokeWidth="1.5" />
          <rect x="9" y="19" width="14" height="2" fill="#F5D7C4" />
          <rect x="11" y="5" width="4" height="10" fill="#B5AA99" stroke="#221C16" strokeWidth="1.5" />
          <rect x="8" y="4" width="10" height="4" fill="#6F675C" stroke="#221C16" strokeWidth="1.5" />
          <rect x="20" y="6" width="3" height="9" fill="#E8B954" stroke="#221C16" strokeWidth="1.5" />
        </svg>
      );

    case "ie":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="11" fill="#2266E3" stroke="#221C16" strokeWidth="2" />
          <ellipse cx="16" cy="16" rx="14" ry="5" transform="rotate(-24 16 16)" stroke="#F5C84B" strokeWidth="2.4" fill="none" />
          <path d="M12 12 H21 V15 H15 V16.5 H20 V19 H15 V20.5 H21 V23 H12 Z" fill="#FFFDF8" />
        </svg>
      );

    case "notepad":
      return (
        <svg {...common}>
          <rect x="6" y="4" width="20" height="24" fill="#FAF6EB" stroke="#221C16" strokeWidth="2" />
          <rect x="6" y="4" width="20" height="5" fill="#2D6FF5" stroke="#221C16" strokeWidth="1.5" />
          <rect x="9" y="2" width="2" height="4" fill="#221C16" />
          <rect x="15" y="2" width="2" height="4" fill="#221C16" />
          <rect x="21" y="2" width="2" height="4" fill="#221C16" />
          <rect x="9" y="12" width="14" height="2" fill="#7A7062" />
          <rect x="9" y="16" width="11" height="2" fill="#7A7062" />
          <rect x="9" y="20" width="13" height="2" fill="#B85C38" />
        </svg>
      );

    case "recycle":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="18" height="21" fill="#D5CEC2" stroke="#221C16" strokeWidth="2" />
          <rect x="5" y="5" width="22" height="3" fill="#EAE3D6" stroke="#221C16" strokeWidth="1.5" />
          <rect x="11" y="11" width="2" height="13" fill="#7A7062" />
          <rect x="15" y="11" width="2" height="13" fill="#7A7062" />
          <rect x="19" y="11" width="2" height="13" fill="#7A7062" />
          <rect x="12" y="14" width="8" height="6" fill="#529E56" stroke="#221C16" strokeWidth="1.2" />
        </svg>
      );

    case "contact":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="26" height="18" fill="#FAF6EB" stroke="#221C16" strokeWidth="2" />
          <path d="M4 8 L16 17 L28 8" stroke="#221C16" strokeWidth="2" fill="none" />
          <rect x="21" y="10" width="5" height="4" fill="#D95338" />
          <rect x="6" y="19" width="7" height="2" fill="#2266E3" />
        </svg>
      );

    case "terminal":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="26" height="22" fill="#1C1916" stroke="#221C16" strokeWidth="2" />
          <rect x="4" y="6" width="24" height="4" fill="#1847B8" />
          <path d="M8 14 L12 17 L8 20" stroke="#C5FF4A" strokeWidth="2" fill="none" />
          <rect x="14" y="19" width="7" height="2" fill="#C5FF4A" />
        </svg>
      );

    case "linkedin":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="24" height="24" rx="2" fill="#1458B8" stroke="#221C16" strokeWidth="2" />
          <rect x="9" y="13" width="3.5" height="10" fill="#FFFDF8" />
          <rect x="9" y="8.5" width="3.5" height="3" fill="#FFFDF8" />
          <path d="M15 13 H18.5 V15 C19.5 13.5 21 13 22.5 13 C24.5 13 25 14.5 25 17 V23 H21.5 V17.5 C21.5 16.5 21 16 20 16 C19 16 18.5 16.5 18.5 17.5 V23 H15 Z" fill="#FFFDF8" />
        </svg>
      );

    case "twitter":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="24" height="24" rx="2" fill="#221C16" stroke="#221C16" strokeWidth="2" />
          <path d="M9 9 L23 23 M23 9 L9 23" stroke="#FFFDF8" strokeWidth="3" />
          <rect x="22" y="6" width="3" height="3" fill="#1FC7FF" />
        </svg>
      );

    case "threads":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="24" height="24" rx="2" fill="#3B332B" stroke="#221C16" strokeWidth="2" />
          <circle cx="16" cy="16" r="7" stroke="#FAF6EB" strokeWidth="2.3" fill="none" />
          <circle cx="16" cy="16" r="2.8" fill="#FAF6EB" />
          <rect x="19" y="15" width="4" height="2" fill="#C5FF4A" />
        </svg>
      );

    case "instagram":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#C4566D" stroke="#221C16" strokeWidth="2" />
          <rect x="7" y="7" width="18" height="18" rx="3" fill="#E39763" stroke="#221C16" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="5" fill="#2A231E" stroke="#FFFDF8" strokeWidth="2" />
          <circle cx="21.5" cy="10.5" r="1.5" fill="#FFFDF8" />
        </svg>
      );

    case "display":
      return (
        <svg {...common}>
          <rect x="4" y="5" width="24" height="18" fill="#E6DEC8" stroke="#221C16" strokeWidth="2" />
          <rect x="7" y="8" width="18" height="12" fill="#2D6FF5" />
          <path d="M7 18 L13 13 L18 16 L25 11 V20 H7 Z" fill="#C97B4B" />
          <circle cx="11" cy="11" r="2" fill="#F2C85B" />
          <rect x="11" y="23" width="10" height="4" fill="#B5AA99" stroke="#221C16" strokeWidth="1.5" />
        </svg>
      );

    case "photo":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="24" height="24" fill="#FAF6EB" stroke="#221C16" strokeWidth="2" />
          <rect x="7" y="7" width="18" height="14" fill="#6F8FAF" stroke="#221C16" strokeWidth="1.5" />
          <path d="M7 19 L13 14 L18 17 L25 12 V21 H7 Z" fill="#B85C38" />
          <circle cx="20" cy="10" r="2" fill="#F5D36C" />
        </svg>
      );
  }
}

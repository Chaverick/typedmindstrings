import type { SocialProfile } from "@/data/profile";

export type AppId =
  | "my-computer"
  | "work"
  | "projects"
  | "ie-browser"
  | "recycle-bin"
  | "contact"
  | "terminal"
  | "display"
  | "photo-viewer";

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DesktopIconConfig {
  id: string;
  label: string;
  appId: AppId;
  iconType:
    | "computer"
    | "work"
    | "folder"
    | "ai-lab"
    | "ie"
    | "recycle"
    | "contact"
    | "terminal"
    | "linkedin"
    | "twitter"
    | "threads"
    | "instagram";
  socialTab?: SocialProfile["id"];
  col: number;
  row: number;
}

export interface RetroDialogState {
  title: string;
  message: string;
  detail?: string;
  variant: "error" | "warning" | "info";
}

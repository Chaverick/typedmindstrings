import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0c2ea8] text-[#fffdf8] flex items-center justify-center p-6 font-mono-retro">
      <div className="max-w-lg w-full space-y-4">
        <div className="inline-block bg-[#e2dacd] text-[#0c2ea8] px-3 py-0.5 font-pixel text-xs">
          ERROR 404 — FILE NOT FOUND
        </div>
        <p className="text-sm leading-relaxed">
          The requested path does not exist on C:\ARMAAN. It may have been moved to the Recycle Bin
          during an aggressive &ldquo;Ship, Ship, Ship!&rdquo; session.
        </p>
        <Link
          href="/"
          className="win-btn inline-block px-4 py-2 text-xs font-pixel text-[#221c16]"
        >
          ← Reboot to Desktop
        </Link>
      </div>
    </div>
  );
}

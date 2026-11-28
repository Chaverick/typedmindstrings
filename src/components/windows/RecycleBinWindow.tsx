"use client";

import React, { useState } from "react";
import { RECYCLE_BIN_ITEMS } from "@/data/projects";

interface RecycleBinWindowProps {
  onAttemptEmpty: () => void;
}

export function RecycleBinWindow({ onAttemptEmpty }: RecycleBinWindowProps) {
  const [selectedId, setSelectedId] = useState(RECYCLE_BIN_ITEMS[0].id);
  const selected =
    RECYCLE_BIN_ITEMS.find((i) => i.id === selectedId) ?? RECYCLE_BIN_ITEMS[0];

  return (
    <div className="flex flex-col h-full min-h-0 gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-mono-retro text-xs text-[#4b4238]">
          Abandoned ideas, failed experiments &amp; lessons kept on disk.
        </span>
        <button
          type="button"
          onClick={onAttemptEmpty}
          className="win-btn px-2.5 py-1 text-[11px] font-mono-retro text-[#b83227]"
        >
          🗑️ Empty Recycle Bin
        </button>
      </div>

      {/* Table List */}
      <div className="win-sunken bg-[#fbf8f1] flex-1 min-h-0 overflow-y-auto win-scroll">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#e2dacd] border-b border-[#7a7062] font-mono-retro text-[11px] text-[#3a322a]">
              <th className="py-1.5 px-2.5">Deleted File</th>
              <th className="py-1.5 px-2.5 hidden sm:table-cell">Date</th>
              <th className="py-1.5 px-2.5 text-right">Size</th>
            </tr>
          </thead>
          <tbody>
            {RECYCLE_BIN_ITEMS.map((item) => {
              const active = item.id === selected.id;
              return (
                <tr
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`cursor-retro-pointer border-b border-[#ece5d8] ${
                    active
                      ? "bg-[#1545c2] text-[#fffdf8]"
                      : "hover:bg-[#f1eadc] text-[#221c16]"
                  }`}
                >
                  <td className="py-2 px-2.5 font-mono-retro font-medium">
                    📄 {item.fileName}
                  </td>
                  <td className="py-2 px-2.5 hidden sm:table-cell opacity-80">
                    {item.deletedDate}
                  </td>
                  <td className="py-2 px-2.5 text-right font-mono-retro opacity-80">
                    {item.size}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Lesson Learned Inspector */}
      <div className="win-sunken bg-[#f4eee2] p-3 space-y-1.5 selectable-text">
        <div className="font-pixel text-[10px] text-[#b85c38]">
          POST-MORTEM // {selected.fileName}
        </div>
        <p className="text-xs text-[#3b332b]">
          <strong className="font-semibold">What it was:</strong> {selected.whatItWas}
        </p>
        <p className="text-xs text-[#1038a8] font-medium">
          <strong>Lesson learned:</strong> {selected.lessonLearned}
        </p>
      </div>
    </div>
  );
}

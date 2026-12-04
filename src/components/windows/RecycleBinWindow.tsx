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
    <div className="flex flex-col h-full min-h-0 gap-2.5 p-1">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-[14px] font-medium text-[#433a30]">
          Abandoned ideas, failed experiments &amp; lessons kept on disk.
        </span>
        <button
          type="button"
          onClick={onAttemptEmpty}
          className="win-btn px-3.5 py-1.5 text-[13px] font-semibold text-[#b52c22]"
        >
          🗑️ Empty Recycle Bin
        </button>
      </div>

      {/* Table List */}
      <div className="win-sunken bg-[#fdfbf6] flex-1 min-h-0 overflow-y-auto win-scroll">
        <table className="w-full text-left border-collapse text-[14px]">
          <thead>
            <tr className="bg-[#e6dfd2] border-b-2 border-[#7d7365] font-mono-retro text-[12.5px] text-[#2f2821]">
              <th className="py-2.5 px-3.5">Deleted File</th>
              <th className="py-2.5 px-3.5 hidden sm:table-cell">Date</th>
              <th className="py-2.5 px-3.5 text-right">Size</th>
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
                      ? "bg-[#1442b8] text-[#fffefb]"
                      : "hover:bg-[#f3ede2] text-[#1e1812]"
                  }`}
                >
                  <td className="py-3 px-3.5 font-mono-retro font-medium">
                    📄 {item.fileName}
                  </td>
                  <td className="py-3 px-3.5 hidden sm:table-cell opacity-85">
                    {item.deletedDate}
                  </td>
                  <td className="py-3 px-3.5 text-right font-mono-retro opacity-85">
                    {item.size}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Lesson Learned Inspector */}
      <div className="win-sunken bg-[#f4eee2] p-4 space-y-2 selectable-text">
        <div className="font-pixel text-[12px] text-[#b85c38]">
          POST-MORTEM // {selected.fileName}
        </div>
        <p className="text-[14.5px] text-[#2f2821] leading-relaxed">
          <strong>What it was:</strong> {selected.whatItWas}
        </p>
        <p className="text-[14.5px] text-[#113cb0] font-semibold leading-relaxed">
          Lesson learned: {selected.lessonLearned}
        </p>
      </div>
    </div>
  );
}

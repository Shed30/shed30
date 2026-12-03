"use client";

import { useState } from "react";
import { work, type WorkType } from "../data";
import WorkCard from "../WorkCard";

const TABS: ("All" | WorkType)[] = ["All", "Film", "Series", "Animation", "Campaigns"];

export default function WorkGrid() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const shown = tab === "All" ? work : work.filter((w) => w.type === tab);
  return (
    <>
      <div role="group" aria-label="Filter work" className="mb-8 flex flex-wrap gap-2.5">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-full border px-5 py-1.5 font-display text-[15px] font-bold ${
              tab === t ? "border-transparent bg-gradient-to-r from-[#9333EA] to-[#C026D3] text-white" : "border-white/25 bg-transparent text-white hover:border-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((w) => (
          <WorkCard key={w.title} w={w} />
        ))}
      </div>
    </>
  );
}

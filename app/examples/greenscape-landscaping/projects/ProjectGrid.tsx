"use client";

import { useState } from "react";
import { projects, type ProjectType } from "../data";

const TABS: ("All Projects" | ProjectType)[] = ["All Projects", "Gardens", "Decks & Patios", "Retaining Walls", "Outdoor Living"];

export default function ProjectGrid() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All Projects");
  const shown = tab === "All Projects" ? projects : projects.filter((p) => p.type === tab);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2.5">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-md border px-4 py-2 font-display text-[15px] font-bold ${
              tab === t ? "border-[#2E6B1F] bg-[#2E6B1F] text-white" : "border-[#D3D7C6] bg-white text-[#1E2A1C] hover:border-[#2E6B1F]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.title} className={`group relative overflow-hidden rounded-lg ${p.big && tab === "All Projects" ? "sm:col-span-2 sm:row-span-2" : ""}`}>
            <img src={p.img} alt={p.title} loading="lazy" className="block aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pt-10 pb-3 text-white">
              <p className="m-0 font-display text-[18px] font-bold">{p.title}</p>
              <p className="m-0 text-[14px] text-white/80">
                {p.type} · {p.place}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

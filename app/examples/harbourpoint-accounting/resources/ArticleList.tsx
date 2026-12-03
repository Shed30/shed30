"use client";

import { useState } from "react";
import { articles, type Topic } from "../data";

const TABS: ("All" | Topic)[] = ["All", "Tax Tips", "Business Planning", "Xero", "Guides"];

export default function ArticleList() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const shown = tab === "All" ? articles : articles.filter((a) => a.topic === tab);
  return (
    <>
      <div role="group" aria-label="Filter resources" className="mb-8 flex flex-wrap gap-2.5">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-md border px-5 py-2 font-display text-[15px] font-bold ${
              tab === t ? "border-[#0E5BB5] bg-[#0E5BB5] text-white" : "border-[#C9D8EA] bg-white text-[#1B2B45] hover:border-[#0E5BB5]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <li key={a.title} className="flex flex-col overflow-hidden rounded-xl border border-[#DCE7F3] bg-white shadow-[0_10px_30px_rgba(13,59,120,0.07)]">
            <img src={a.img} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <p className="m-0 text-[13px] font-bold tracking-wider text-[#0E5BB5] uppercase">{a.topic}</p>
              <h2 className="m-0 mt-1 font-display text-[20px] font-extrabold text-[#0D3B78]">{a.title}</h2>
              <p className="m-0 mt-2 flex-1 text-[16px] text-[#4A5A73]">{a.text}</p>
              <span className="mt-4 font-display text-[15px] font-bold text-[#0E5BB5]">Read More →</span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

"use client";

import { useState } from "react";
import LineIcon from "@/components/examples/LineIcon";
import { BASE, classes, type ClassType } from "../data";

const TABS: ("All Classes" | ClassType)[] = ["All Classes", "Yoga", "Pilates", "Mindfulness", "Wellbeing"];

export default function ClassList() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All Classes");
  const shown = tab === "All Classes" ? classes : classes.filter((c) => c.type === tab);
  return (
    <>
      <div role="group" aria-label="Filter classes" className="mb-8 flex flex-wrap justify-center gap-2 rounded-full bg-white p-1.5 shadow-sm sm:inline-flex">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-full border-0 px-5 py-2 text-[15px] ${tab === t ? "bg-[#2F4F2B] font-semibold text-white" : "bg-transparent text-[#2E3A2B] hover:bg-[#EEF1E6]"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <li key={c.name} className="overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_rgba(47,79,43,0.08)]">
            <img src={c.img} alt={c.name} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
            <div className="p-5">
              <p className="m-0 text-[13px] font-semibold tracking-wider text-[#3F6B3A] uppercase">{c.type}</p>
              <h2 className="m-0 mt-1 font-serif text-[23px] font-normal">{c.name}</h2>
              <p className="m-0 mt-2 flex items-center gap-2 text-[15px] text-[#5B6657]">
                <LineIcon name="calendar" size={18} /> {c.when}
              </p>
              <p className="m-0 mt-1 flex items-center gap-2 text-[15px] text-[#5B6657]">
                <LineIcon name="clock" size={18} /> {c.length}
              </p>
              <a href={`${BASE}/contact#book`} className="mt-3 inline-block font-semibold text-[#2F4F2B]">
                Book a spot →
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

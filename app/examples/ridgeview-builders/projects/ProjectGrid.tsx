"use client";

import { useState } from "react";
import { projects, type ProjectType } from "../data";

const FILTERS: ("All" | ProjectType)[] = ["All", "New Builds", "Renovations", "Extensions"];

export default function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`cursor-pointer rounded-md border px-5 py-2 text-[15px] font-bold ${
              filter === f ? "border-[#F26B1D] bg-[#F26B1D] text-white" : "border-[#D5D0C6] bg-white text-[#1B1E21] hover:border-[#1B1E21]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.title}>
            <article className="group h-full overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
              <div className="overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="block aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                <p className="m-0 text-[13px] font-bold tracking-[0.14em] text-[#F26B1D] uppercase">
                  {p.type} · {p.place}
                </p>
                <h2 className="m-0 mt-1 text-[21px] font-extrabold">{p.title}</h2>
                <p className="m-0 mt-2 text-[16px] leading-normal text-[#4A4F54]">{p.text}</p>
                <p className="m-0 mt-3 text-[14px] font-bold text-[#6B7075]">Built in {p.time}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}

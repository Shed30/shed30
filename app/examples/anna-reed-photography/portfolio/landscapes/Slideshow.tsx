"use client";

import { useState } from "react";
import { landscapes } from "../../data";

export default function Slideshow() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + landscapes.length) % landscapes.length);
  const cur = landscapes[i];

  return (
    <div>
      <div className="relative overflow-hidden rounded-lg">
        <img src={cur.img} alt={cur.title} className="block aspect-[16/9] w-full object-cover" />
        {[
          [-1, "Previous photo", "left-3", "‹"],
          [1, "Next photo", "right-3", "›"],
        ].map(([d, label, pos, ch]) => (
          <button
            key={String(d)}
            type="button"
            aria-label={String(label)}
            onClick={() => go(Number(d))}
            className={`absolute top-1/2 ${pos} flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-white/80 bg-black/30 text-[28px] leading-none text-white hover:bg-black/50`}
          >
            {ch}
          </button>
        ))}
        <p className="absolute bottom-0 left-0 m-0 bg-gradient-to-t from-black/60 to-transparent px-5 pt-10 pb-4 font-serif text-[20px]" aria-live="polite">
          {cur.title} <span className="text-[14px] text-white/70">· {i + 1} of {landscapes.length}</span>
        </p>
      </div>
      <ul className="m-0 mt-3 grid list-none grid-cols-3 gap-3 p-0 sm:grid-cols-6">
        {landscapes.map((l, n) => (
          <li key={l.title}>
            <button
              type="button"
              aria-label={`Show ${l.title}`}
              aria-current={n === i}
              onClick={() => setI(n)}
              className={`block w-full cursor-pointer overflow-hidden rounded border-[3px] bg-transparent p-0 ${n === i ? "border-[#E06C8A]" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <img src={l.img} alt="" className="block aspect-[3/2] w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

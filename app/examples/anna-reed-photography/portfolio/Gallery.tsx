"use client";

import { useEffect, useRef, useState } from "react";
import { photos, type Category } from "../data";

const TABS: ("All" | Category)[] = ["All", "Landscapes", "People", "Nature", "Travel"];

export default function Gallery() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [open, setOpen] = useState<(typeof photos)[number] | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const shown = tab === "All" ? photos : photos.filter((p) => p.category === tab);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <div role="group" aria-label="Filter photos" className="mb-8 flex flex-wrap gap-2.5">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-full border px-5 py-1.5 text-[15px] ${
              tab === t ? "border-[#E06C8A] bg-[#E06C8A] font-semibold text-white" : "border-white/30 bg-transparent text-white hover:border-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3">
        {shown.map((p) => (
          <li key={p.title}>
            <button type="button" onClick={() => setOpen(p)} className="group block w-full cursor-zoom-in overflow-hidden rounded border-0 bg-transparent p-0">
              <img src={p.img} alt={p.title} loading="lazy" className="block aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dlg.current && setOpen(null)}
        aria-label={open?.title}
        className="m-auto max-h-[92dvh] w-[min(1000px,calc(100%-24px))] border-0 bg-transparent p-0 backdrop:bg-black/85"
      >
        {open && (
          <figure className="m-0">
            <img src={open.img} alt={open.title} className="block max-h-[80dvh] w-full rounded object-contain" />
            <figcaption className="mt-3 flex items-center justify-between text-white">
              <span className="font-serif text-[20px]">
                {open.title} <span className="text-[15px] text-white/60">· {open.category}</span>
              </span>
              <button type="button" onClick={() => setOpen(null)} className="cursor-pointer rounded border border-white/40 bg-transparent px-3 py-1 text-white">
                Close ✕
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}

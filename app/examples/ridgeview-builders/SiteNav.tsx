"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { BASE, NAV } from "./data";

export function Logo() {
  return (
    <a href={BASE} className="flex items-center gap-3 text-white no-underline hover:text-white">
      <svg aria-hidden="true" width="42" height="38" viewBox="0 0 42 38" fill="#F26B1D">
        <path d="M21 2 L40 19 L35 19 L35 36 L25 36 L25 25 L17 25 L17 36 L7 36 L7 19 L2 19 Z" />
        <rect x="29" y="5" width="5" height="9" />
      </svg>
      <span className="font-display text-[19px] leading-[1.05] font-extrabold">
        Ridgeview
        <br />
        Builders
      </span>
    </a>
  );
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1B1E21]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Logo />
        <nav aria-label="Ridgeview Builders" className="hidden items-center gap-7 lg:flex">
          {NAV.map(([href, label]) => {
            const active = path === BASE + href;
            return (
              <a
                key={label}
                href={BASE + href}
                aria-current={active ? "page" : undefined}
                className={`border-b-[3px] pb-1 text-[15px] font-semibold no-underline ${
                  active ? "border-[#F26B1D] text-white" : "border-transparent text-white/75 hover:text-white"
                }`}
              >
                {label}
              </a>
            );
          })}
          <a
            href={`${BASE}/quote`}
            className="rounded-md bg-[#F26B1D] px-5 py-2.5 text-[15px] font-bold text-white no-underline hover:bg-[#D95A10] hover:text-white"
          >
            Get a quote →
          </a>
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="rv-menu"
          onClick={() => setOpen((v) => !v)}
          className="cursor-pointer rounded-md border border-white/30 bg-transparent px-3.5 py-2 text-[15px] font-bold text-white lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="rv-menu" aria-label="Ridgeview Builders" className="border-t border-white/10 bg-[#1B1E21] lg:hidden">
          <ul className="m-0 list-none p-0 px-5 py-2">
            {NAV.map(([href, label]) => (
              <li key={label} className="border-b border-white/10 last:border-b-0">
                <a
                  href={BASE + href}
                  aria-current={path === BASE + href ? "page" : undefined}
                  className={`block py-3 text-[17px] font-bold no-underline ${
                    path === BASE + href ? "text-[#F26B1D]" : "text-white hover:text-[#F26B1D]"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

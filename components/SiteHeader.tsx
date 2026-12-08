"use client";

import { useEffect, useState } from "react";
import { LEARN_URL } from "@/lib/links";

// Links start with "/" so they also work from the privacy and 404 pages.
export const NAV_LINKS: [string, string][] = [
  ["/#make", "What I make"],
  ["/#work", "Workbench"],
  ["/#shed", "The toolshed"],
  ["/#studio", "Design Studio"],
  [LEARN_URL, "Learn"],
  ["/#how", "How I work"],
  ["/#about", "About"],
];

/** Sticky site header. Full menu on wide screens, a Menu button on smaller ones. */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6D1C3] bg-kraft/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
        <a href="/#top" aria-label="Shed30 home" className="flex shrink-0">
          <img src="/images/shed30-logo.svg" alt="Shed30" width={124} height={36} className="h-8 w-auto md:h-9" />
        </a>

        {/* Wide screens: full menu */}
        <nav aria-label="Main" className="hidden items-center gap-[18px] text-[15px] font-semibold xl:flex">
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href} className="text-navy no-underline hover:text-teal-dark">
              {label}
            </a>
          ))}
          <a href="/#contact" className="ml-1 rounded-md bg-navy px-[18px] py-2.5 text-cream no-underline hover:text-cream">
            Start a conversation →
          </a>
        </nav>

        {/* Smaller screens: conversation button stays visible, the rest sits behind Menu */}
        <div className="flex items-center gap-2.5 xl:hidden">
          <a
            href="/#contact"
            className="hidden rounded-md bg-navy px-4 py-2.5 text-[15px] font-semibold text-cream no-underline hover:text-cream sm:inline-block"
          >
            Start a conversation →
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex cursor-pointer items-center gap-2 rounded-md border-[1.5px] border-navy bg-paper px-3.5 py-2 font-display text-[15px] font-bold text-navy"
          >
            <svg aria-hidden="true" width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M3 1 L15 13 M15 1 L3 13" />
              ) : (
                <path d="M1 1.5 H17 M1 7 H17 M1 12.5 H17" />
              )}
            </svg>
            Menu
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-[#D6D1C3] bg-paper xl:hidden">
          <ul className="mx-auto m-0 flex max-w-[1200px] list-none flex-col p-0 px-4 py-2 md:px-8">
            {NAV_LINKS.map(([href, label]) => (
              <li key={href} className="border-b border-dashed border-dash last:border-b-0">
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-lg font-bold text-navy no-underline hover:text-teal-dark"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="py-3 sm:hidden">
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="block rounded-md bg-navy px-4 py-3 text-center font-display font-bold text-cream no-underline hover:text-cream"
              >
                Start a conversation →
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

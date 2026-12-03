"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

// Sticky header for the sample sites. Each site passes its own logo, links and Tailwind classes.

export type NavStyle = {
  header: string; // header background, border, text
  link: string; // normal link
  active: string; // current page link
  cta?: string; // call-to-action button
  menuButton: string; // phone menu button
  menu: string; // phone menu panel
};

export default function SampleNav({
  base,
  links,
  logo,
  cta,
  style,
  extra,
}: {
  base: string;
  links: [string, string][];
  logo: React.ReactNode;
  cta?: [string, string];
  style: NavStyle;
  extra?: React.ReactNode; // e.g. a cart icon
}) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const isActive = (href: string) => path === base + href;

  return (
    <header className={`sticky top-0 z-40 ${style.header}`}>
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3 md:px-8">
        {logo}
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {links.map(([href, label]) => (
            <a
              key={label}
              href={base + href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`border-b-2 pb-0.5 no-underline ${isActive(href) ? style.active : `border-transparent ${style.link}`}`}
            >
              {label}
            </a>
          ))}
          {extra}
          {cta && (
            <a href={base + cta[0]} className={`no-underline ${style.cta}`}>
              {cta[1]}
            </a>
          )}
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          {extra}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="sample-menu"
            onClick={() => setOpen((v) => !v)}
            className={`cursor-pointer ${style.menuButton}`}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="sample-menu" aria-label="Main" className={`lg:hidden ${style.menu}`}>
          <ul className="m-0 list-none p-0 px-5 py-2">
            {[...links, ...(cta ? [cta] : [])].map(([href, label]) => (
              <li key={label} className="border-b border-current/10 last:border-b-0">
                <a
                  href={base + href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`block py-3 text-[17px] no-underline ${isActive(href) ? style.active : style.link}`}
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

"use client";

import { useEffect, useRef, useState } from "react";
import { Tape } from "@/components/Decor";
import { CATEGORIES, samples, type Sample } from "@/app/examples/samples";

// Small tilts so the cards look pinned up by hand
const TILTS = ["-rotate-[0.8deg]", "rotate-[0.6deg]", "-rotate-[0.3deg]", "rotate-[0.9deg]", "rotate-[0.2deg]", "-rotate-[0.7deg]"];

function Screenshot({ sample, full }: { sample: Sample; full?: boolean }) {
  return (
    <img
      src={sample.image}
      alt={`Home page of ${sample.brand}, a sample ${sample.title.toLowerCase()}`}
      loading={full ? "eager" : "lazy"}
      className={`block w-full rounded-md border border-[#D9D4C7] ${
        full ? "h-auto" : "aspect-[2/1] object-cover object-left-top"
      }`}
    />
  );
}

export default function ExampleGallery() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<Sample | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastButton = useRef<HTMLButtonElement | null>(null);

  const shown = filter === "All" ? samples : samples.filter((s) => s.category === filter);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  function close() {
    setOpen(null);
    lastButton.current?.focus();
  }

  return (
    <>
      {/* Filters */}
      <div role="group" aria-label="Filter examples" className="mb-10 flex flex-wrap gap-2.5">
        {CATEGORIES.map((c) => {
          const count = c === "All" ? samples.length : samples.filter((s) => s.category === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`cursor-pointer rounded-full border-[1.5px] px-4 py-1.5 font-display text-[15px] font-bold transition-colors ${
                active ? "border-navy bg-navy text-cream" : "border-navy/40 bg-paper text-navy hover:border-navy"
              }`}
            >
              {c} <span className={active ? "text-teal-pale" : "text-muted"}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-x-7 gap-y-10 p-0">
        {shown.map((s, i) => (
          <li key={s.slug}>
            <button
              type="button"
              onClick={(e) => {
                lastButton.current = e.currentTarget;
                setOpen(s);
              }}
              className={`tool-card card-shadow relative block w-full cursor-pointer border border-rule bg-white p-4 pb-5 text-left ${TILTS[i % TILTS.length]}`}
            >
              <Tape className="-top-3 left-1/2 -ml-[40px] h-6 w-[80px] rotate-[2deg]" />
              <Screenshot sample={s} />
              <div className="mt-3.5 flex items-start justify-between gap-3">
                <div>
                  <p className="m-0 font-mono text-[13px] text-teal-dark">{s.category}</p>
                  <h3 className="m-0 mt-0.5 text-[19px] leading-tight text-navy">{s.title}</h3>
                  <p className="m-0 mt-1 text-[15px] leading-snug text-muted">{s.brand}</p>
                </div>
                {s.site ? (
                  <span className="shrink-0 -rotate-[3deg] rounded bg-teal px-2 py-0.5 font-mono text-[12px] text-white">
                    FULL SITE
                  </span>
                ) : (
                  s.sample && (
                    <span className="shrink-0 rotate-[3deg] rounded border border-brass px-2 py-0.5 font-mono text-[12px] text-brass-dark">
                      SAMPLE
                    </span>
                  )
                )}
              </div>
              <p className="m-0 mt-2.5 text-[15px] leading-normal">{s.summary}</p>
              <p className="m-0 mt-2 font-hand text-[21px] leading-tight text-teal-dark">{s.note}</p>
            </button>
          </li>
        ))}
      </ul>

      {/* Detail view */}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-labelledby="example-title"
        className="m-auto w-[min(920px,calc(100%-24px))] max-h-[calc(100dvh-24px)] overflow-y-auto border-0 bg-transparent p-0 backdrop:bg-navy-deep/70"
      >
        {open && (
          <div className="sheet grid-paper px-5 pt-6 pb-8 md:px-10 md:pt-9">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="m-0 font-mono text-[14px] text-teal-dark">
                  {open.category} · {open.sample ? "Sample website" : "Client project"}
                </p>
                <h2 id="example-title" className="m-0 mt-1 text-[26px] leading-tight font-extrabold text-navy md:text-[32px]">
                  {open.title}
                </h2>
                <p className="m-0 mt-1 text-muted">{open.brand}</p>
              </div>
              <button
                type="button"
                onClick={close}
                className="shrink-0 cursor-pointer rounded-md border-[1.5px] border-navy bg-paper px-3.5 py-1.5 font-display text-[15px] font-bold text-navy"
              >
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>

            {open.site ? (
              <a href={open.site} className="block" aria-label={`Open the full ${open.brand} sample site`}>
                <Screenshot sample={open} full />
              </a>
            ) : (
              <Screenshot sample={open} full />
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              {open.site ? (
                <a
                  href={open.site}
                  className="rounded-md bg-teal px-5 py-2.5 font-display font-bold text-white no-underline hover:bg-teal-dark hover:text-white"
                >
                  View the full site →
                </a>
              ) : (
                <span className="rounded-md border-[1.5px] border-dashed border-pencil px-4 py-2 font-display text-[15px] font-bold text-muted">
                  Full site coming soon
                </span>
              )}
              {open.sample && (
                <span className="font-hand text-[21px] leading-tight text-muted">
                  Made-up business, real kind of problem.
                </span>
              )}
            </div>

            <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
              <div>
                <h3 className="m-0 mb-1.5 text-[18px] text-navy">The problem</h3>
                <p className="m-0 text-[16px] leading-normal">{open.brief}</p>
                <h3 className="m-0 mt-5 mb-1.5 text-[18px] text-navy">Good for</h3>
                <p className="m-0 text-[16px] leading-normal">{open.goodFor}</p>
              </div>
              <div>
                <h3 className="m-0 mb-1.5 text-[18px] text-navy">What&apos;s in it</h3>
                <ul className="m-0 list-disc pl-5 text-[16px] leading-normal">
                  {open.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <h3 className="m-0 mt-5 mb-1.5 text-[18px] text-navy">Where AI helped</h3>
                <p className="m-0 text-[16px] leading-normal">{open.ai}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {open.tools.map((t) => (
                <span key={t} className="rounded-full bg-teal-wash px-3 py-1 font-mono text-[13px] text-teal-deeper">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-dashed border-dash pt-6">
              <a
                href="/#contact"
                className="rounded-md bg-navy px-5 py-3 font-display font-bold text-cream no-underline hover:text-cream"
              >
                Want something like this? Start a conversation →
              </a>
              <span className="font-hand text-[22px] text-muted">Built to order, handed over to you.</span>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

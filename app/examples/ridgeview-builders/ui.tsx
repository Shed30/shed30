// Shared building blocks for the Ridgeview Builders sample pages.

import { BASE, ORANGE } from "./data";

export const H2 = "m-0 font-display text-[32px] leading-[1.05] font-extrabold tracking-tight md:text-[42px]";

export function Kicker({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`m-0 mb-3 text-[14px] font-bold tracking-[0.18em] uppercase ${light ? "text-[#FF8A47]" : ""}`} style={light ? undefined : { color: ORANGE }}>
      {children}
    </p>
  );
}

/** Dark page banner with a photo fading in from the right. */
export function PageHero({
  title,
  text,
  img,
  alt,
  narrow,
}: {
  title: string;
  text: string;
  img: string;
  alt: string;
  narrow?: boolean; // use for portrait-style photos such as people
}) {
  return (
    <section className="relative overflow-hidden bg-[#1B1E21] text-white">
      <img
        src={img}
        alt={alt}
        className={`absolute inset-y-0 right-0 h-full w-full object-cover ${narrow ? "object-[center_25%] md:w-[42%]" : "md:w-[62%]"}`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 max-md:bg-[rgba(27,30,33,0.72)] ${
          narrow
            ? "bg-[linear-gradient(90deg,#1B1E21_0%,#1B1E21_56%,rgba(27,30,33,0)_70%)]"
            : "bg-[linear-gradient(90deg,#1B1E21_0%,#1B1E21_38%,rgba(27,30,33,0.75)_55%,rgba(27,30,33,0.1)_100%)]"
        }`}
      />
      <div className="relative mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <h1 className="m-0 max-w-[600px] font-display text-[44px] leading-none font-extrabold tracking-tight md:text-[60px]">{title}</h1>
        <p className="mt-4 mb-0 max-w-[480px] text-[19px] leading-snug text-white/85">{text}</p>
      </div>
    </section>
  );
}

export function QuoteBand() {
  return (
    <section className="bg-[#F26B1D] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-5 py-10 md:px-8">
        <div>
          <h2 className="m-0 font-display text-[28px] leading-tight font-extrabold md:text-[34px]">Got a project in mind?</h2>
          <p className="m-0 mt-1 text-[18px] text-white/90">Tell us about it and we&apos;ll come and have a look.</p>
        </div>
        <a
          href={`${BASE}/quote`}
          className="rounded-md bg-[#1B1E21] px-7 py-3.5 text-[17px] font-bold text-white no-underline hover:bg-black hover:text-white"
        >
          Get a quote →
        </a>
      </div>
    </section>
  );
}

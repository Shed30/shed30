// Shared pieces for the Metro Auto Care sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { BASE, DARK } from "./data";

export const BTN =
  "inline-block rounded-md bg-[#E21F26] px-6 py-3 font-display text-[16px] font-bold text-white no-underline hover:bg-[#C2161D] hover:text-white";
export const BTN_GHOST =
  "inline-block rounded-md border-2 border-white/60 px-6 py-2.5 font-display text-[16px] font-bold text-white no-underline hover:border-white hover:text-white";
export const H2 = "m-0 font-display text-[32px] leading-tight font-extrabold tracking-tight md:text-[42px]";

export const FORM: FormStyle = {
  form: "rounded-xl bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)] md:p-8",
  label: "font-display text-[14px] font-bold",
  field: "w-full rounded-md border border-[#CED2D6] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#E21F26] focus:ring-2 focus:ring-[#E21F26]/20",
  button: "rounded-md bg-[#E21F26] px-8 py-3.5 font-display text-[17px] font-bold text-white hover:bg-[#C2161D]",
  success: "rounded-xl border-2 border-[#E21F26] bg-white p-8 text-center",
};

export function RedLine() {
  return <span aria-hidden="true" className="mt-5 block h-1 w-28 -skew-x-12 rounded-full bg-[#E21F26]" />;
}

export function Hero(props: {
  title: React.ReactNode;
  text?: string;
  img: string;
  alt: string;
  children?: React.ReactNode;
  photoClass?: string;
}) {
  return (
    <SampleHero
      {...props}
      bg={DARK}
      titleClass="font-display text-[42px] leading-[1.05] font-extrabold tracking-tight text-white md:text-[56px]"
      textClass="text-white/85"
    />
  );
}

export function BookBand() {
  return (
    <section className="relative overflow-hidden bg-[#E21F26] text-white">
      <div aria-hidden="true" className="absolute -right-10 inset-y-0 w-64 -skew-x-[25deg] bg-[#C2161D]" />
      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 px-5 py-10 md:px-8">
        <div>
          <h2 className="m-0 font-display text-[28px] font-extrabold md:text-[34px]">WOF or service due?</h2>
          <p className="m-0 mt-1 text-[18px] text-white/90">Book online in under a minute, any time of day.</p>
        </div>
        <a href={`${BASE}/book`} className="rounded-md bg-[#15171A] px-7 py-3.5 font-display text-[17px] font-bold text-white no-underline hover:bg-black hover:text-white">
          Book a Service →
        </a>
      </div>
    </section>
  );
}

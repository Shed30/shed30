// Shared pieces for the HarbourPoint sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { BASE, SKY } from "./data";

export const BTN =
  "inline-block rounded-md bg-[#0E5BB5] px-6 py-3 font-display text-[16px] font-bold text-white no-underline hover:bg-[#0B4A93] hover:text-white";
export const H2 = "m-0 font-display text-[32px] leading-tight font-extrabold tracking-tight text-[#0D3B78] md:text-[42px]";
export const CARD = "rounded-xl border border-[#DCE7F3] bg-white shadow-[0_10px_30px_rgba(13,59,120,0.07)]";

export const FORM: FormStyle = {
  form: "rounded-2xl bg-white p-6 shadow-[0_18px_48px_rgba(13,59,120,0.14)] md:p-8",
  label: "font-display text-[14px] font-bold",
  field: "w-full rounded-md border border-[#C9D8EA] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#0E5BB5] focus:ring-2 focus:ring-[#0E5BB5]/20",
  button: "w-full rounded-md bg-[#0E5BB5] px-6 py-3 font-display text-[17px] font-bold text-white hover:bg-[#0B4A93]",
  success: "rounded-2xl border-2 border-[#0E5BB5] bg-white p-8 text-center",
};

export function Hero(props: { title: React.ReactNode; text?: string; img: string; alt: string; children?: React.ReactNode; photoClass?: string }) {
  return (
    <SampleHero
      {...props}
      bg={SKY}
      photoWidth="md:w-[50%]"
      titleClass="font-display text-[42px] leading-[1.05] font-extrabold tracking-tight text-[#0D3B78] md:text-[56px]"
    />
  );
}

export function TalkBand() {
  return (
    <section className="bg-[#0E5BB5] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 px-5 py-10 md:px-8">
        <div>
          <h2 className="m-0 font-display text-[28px] font-extrabold md:text-[34px]">Let&apos;s talk about your business</h2>
          <p className="m-0 mt-1 text-[18px] text-white/90">Your first meeting is free, with no obligation.</p>
        </div>
        <a href={`${BASE}/contact`} className="rounded-md bg-white px-7 py-3.5 font-display text-[17px] font-bold text-[#0D3B78] no-underline hover:bg-[#EEF5FC] hover:text-[#0D3B78]">
          Talk to Us →
        </a>
      </div>
    </section>
  );
}

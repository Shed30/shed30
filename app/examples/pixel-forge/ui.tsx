// Shared pieces for the Pixel Forge sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { INK } from "./data";

export const BTN =
  "inline-block rounded-md bg-gradient-to-r from-[#9333EA] to-[#C026D3] px-6 py-3 font-display text-[16px] font-bold text-white no-underline shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:from-[#7E22CE] hover:to-[#A21CAF] hover:text-white";
export const BTN_GHOST =
  "inline-block rounded-md border-2 border-white/60 px-6 py-2.5 font-display text-[16px] font-bold text-white no-underline hover:border-white hover:text-white";
export const H2 = "m-0 font-display text-[32px] leading-tight font-extrabold tracking-tight md:text-[44px]";
export const GRAD = "bg-gradient-to-r from-[#C084FC] to-[#E879F9] bg-clip-text text-transparent";

export const FORM: FormStyle = {
  form: "rounded-2xl border border-white/10 bg-[#17132E] p-6 md:p-8",
  label: "font-display text-[14px] font-bold text-white",
  field: "w-full rounded-md border border-white/15 bg-[#0E0B1F] px-3.5 py-2.5 text-[16px] text-white outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/30",
  button: "w-full rounded-md bg-gradient-to-r from-[#9333EA] to-[#C026D3] px-6 py-3 font-display text-[17px] font-bold text-white",
  success: "rounded-2xl border-2 border-[#A855F7] bg-[#17132E] p-8 text-center text-white",
};

/** Purple glow line under banners. */
export function Glow() {
  return (
    <div aria-hidden="true" className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#A855F7] to-transparent shadow-[0_0_30px_6px_rgba(168,85,247,0.5)]" />
  );
}

export function Hero(props: { title: React.ReactNode; text?: string; img: string; alt: string; children?: React.ReactNode; photoClass?: string }) {
  return (
    <>
      <SampleHero
        {...props}
        bg={INK}
        photoWidth="md:w-[58%]"
        titleClass="font-display text-[44px] leading-[1.02] font-extrabold tracking-tight text-white md:text-[60px]"
        textClass="text-white/80"
      />
      <Glow />
    </>
  );
}

// Shared pieces for the Balance sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { CREAM } from "./data";

export const BTN =
  "inline-block rounded-md bg-[#2F4F2B] px-6 py-3 text-[16px] font-semibold text-white no-underline hover:bg-[#233D20] hover:text-white";
export const H2 = "m-0 font-serif text-[34px] leading-tight font-normal md:text-[44px]";

export const FORM: FormStyle = {
  form: "rounded-2xl bg-white p-6 shadow-[0_16px_44px_rgba(47,79,43,0.12)] md:p-8",
  label: "text-[14px] font-semibold",
  field: "w-full rounded-md border border-[#D9D4C4] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#3F6B3A] focus:ring-2 focus:ring-[#3F6B3A]/20",
  button: "w-full rounded-md bg-[#2F4F2B] px-6 py-3 text-[17px] font-semibold text-white hover:bg-[#233D20]",
  success: "rounded-2xl border-2 border-[#3F6B3A] bg-white p-8 text-center",
};

export function Hero(props: { title: React.ReactNode; text?: string; img: string; alt: string; children?: React.ReactNode }) {
  return (
    <>
      <SampleHero {...props} bg={CREAM} titleClass="font-serif text-[46px] leading-[1.05] font-normal md:text-[62px]" />
      <Curve />
    </>
  );
}

/** Soft sage curve under banners. */
export function Curve() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="-mt-px block h-[40px] w-full md:h-[60px]">
      <path d="M0 0 H1440 V20 C 1100 60, 700 0, 380 40 C 220 60, 80 40, 0 30 Z" fill={CREAM} />
      <path d="M0 30 C 80 40, 220 60, 380 40 C 700 0, 1100 60, 1440 20" fill="none" stroke="#C9D3B8" strokeWidth="2" />
    </svg>
  );
}

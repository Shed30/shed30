// Shared pieces for the Coastal Realty sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { SAND } from "./data";

export const BTN =
  "inline-block rounded-md bg-[#0F5E6A] px-6 py-3 text-[16px] font-semibold text-white no-underline hover:bg-[#0B4A53] hover:text-white";
export const BTN_LIGHT =
  "inline-block rounded-md border border-[#D3DAE0] bg-white px-6 py-3 text-[16px] font-semibold text-[#12344D] no-underline hover:border-[#12344D] hover:text-[#12344D]";
export const H2 = "m-0 font-serif text-[34px] leading-tight font-normal md:text-[44px]";

export const FORM: FormStyle = {
  form: "rounded-xl bg-white p-6 shadow-[0_16px_44px_rgba(18,52,77,0.12)] md:p-8",
  label: "text-[14px] font-semibold",
  field: "w-full rounded-md border border-[#D3DAE0] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#0F5E6A] focus:ring-2 focus:ring-[#0F5E6A]/20",
  button: "w-full rounded-md bg-[#0F5E6A] px-6 py-3 text-[17px] font-semibold text-white hover:bg-[#0B4A53]",
  success: "rounded-xl border-2 border-[#0F5E6A] bg-white p-8 text-center",
};

export function TealLine() {
  return <span aria-hidden="true" className="mt-4 block h-[3px] w-24 rounded-full bg-[#0F5E6A]" />;
}

export function Hero(props: { title: React.ReactNode; text?: string; img: string; alt: string; children?: React.ReactNode }) {
  return <SampleHero {...props} bg={SAND} titleClass="font-serif text-[46px] leading-[1.02] font-normal md:text-[62px]" />;
}

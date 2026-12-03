// Shared pieces for the Anna Reed sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { NAVY } from "./data";

export const BTN =
  "inline-block rounded-md border border-[#E06C8A] bg-[#B8405F] px-6 py-3 text-[16px] font-semibold text-white no-underline hover:bg-[#9E3350] hover:text-white";
export const H2 = "m-0 font-serif text-[34px] leading-tight font-normal md:text-[44px]";

export const FORM: FormStyle = {
  form: "rounded-xl bg-white p-6 text-[#1A2030] shadow-[0_20px_50px_rgba(0,0,0,0.35)] md:p-8",
  label: "text-[14px] font-semibold",
  field: "w-full rounded-md border border-[#D3D6DE] bg-white px-3.5 py-2.5 text-[16px] text-[#1A2030] outline-none focus:border-[#B8405F] focus:ring-2 focus:ring-[#B8405F]/20",
  button: "w-full rounded-md bg-[#B8405F] px-6 py-3 text-[17px] font-semibold text-white hover:bg-[#9E3350]",
  success: "rounded-xl border-2 border-[#E06C8A] bg-white p-8 text-center text-[#1A2030]",
};

export function RoseLine() {
  return <span aria-hidden="true" className="mt-5 block h-[3px] w-24 rounded-full bg-[#E06C8A]" />;
}

export function Hero(props: { title: React.ReactNode; text?: string; img: string; alt: string; children?: React.ReactNode; photoClass?: string }) {
  return (
    <SampleHero
      {...props}
      bg={NAVY}
      photoWidth="md:w-[60%]"
      titleClass="font-serif text-[46px] leading-[1.05] font-normal text-white md:text-[62px]"
      textClass="text-white/85"
    />
  );
}

// Shared pieces for The Maker's Shed sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { PAPER } from "./data";

export const BTN =
  "inline-block rounded-md bg-[#8F6428] px-6 py-3 text-[16px] font-semibold text-white no-underline shadow-sm hover:bg-[#76511F] hover:text-white";
export const H2 = "m-0 font-serif text-[34px] leading-tight font-normal md:text-[44px]";

export const FORM: FormStyle = {
  form: "rounded-xl bg-white p-6 shadow-[0_16px_44px_rgba(46,63,44,0.12)] md:p-8",
  label: "text-[14px] font-semibold",
  field: "w-full rounded-md border border-[#D9CFB9] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#2E5A32] focus:ring-2 focus:ring-[#2E5A32]/20",
  button: "w-full rounded-md bg-[#2E5A32] px-6 py-3 text-[17px] font-semibold text-white hover:bg-[#244827]",
  success: "rounded-xl border-2 border-[#2E5A32] bg-white p-8 text-center",
};

export function Hero(props: { title: React.ReactNode; text?: string; img: string; alt: string; children?: React.ReactNode }) {
  return <SampleHero {...props} bg={PAPER} titleClass="font-serif text-[46px] leading-[1.05] font-normal md:text-[60px]" />;
}

/** Torn paper note, used for the home banner text. */
export function PaperNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative max-w-[460px] -rotate-1 bg-[#FBF8F0] px-7 py-8 shadow-[0_18px_40px_rgba(60,45,20,0.25)] [clip-path:polygon(0_2%,6%_0,14%_1.5%,25%_0,38%_2%,52%_0,66%_1.5%,80%_0,92%_2%,100%_0,99%_30%,100%_60%,98.5%_100%,85%_98.5%,70%_100%,55%_98%,40%_100%,25%_98.5%,10%_100%,0_98%,1%_60%)]">
      {children}
    </div>
  );
}

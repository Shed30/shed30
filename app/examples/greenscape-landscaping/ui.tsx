// Shared pieces for the GreenScape sample pages.

import SampleHero from "@/components/examples/SampleHero";
import type { FormStyle } from "@/components/examples/SampleForm";
import { BASE, CREAM, FOREST } from "./data";

export const BTN =
  "inline-block rounded-md bg-[#6BA82E] px-6 py-3 font-display text-[16px] font-bold text-white no-underline hover:bg-[#5A9124] hover:text-white";
export const BTN_GHOST =
  "inline-block rounded-md border-2 border-white/70 px-6 py-2.5 font-display text-[16px] font-bold text-white no-underline hover:border-white hover:text-white";
export const H2 = "m-0 font-display text-[32px] leading-tight font-extrabold tracking-tight md:text-[42px]";

export const FORM: FormStyle = {
  form: "rounded-xl bg-white p-6 shadow-[0_16px_44px_rgba(18,48,28,0.12)] md:p-8",
  label: "font-display text-[14px] font-bold",
  field: "w-full rounded-md border border-[#D3D7C6] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#4E9A2A] focus:ring-2 focus:ring-[#4E9A2A]/20",
  button: "rounded-md bg-[#2E6B1F] px-7 py-3 font-display text-[17px] font-bold text-white hover:bg-[#245619]",
  success: "rounded-xl border-2 border-[#4E9A2A] bg-white p-8 text-center",
};

export function Hero(props: { title: React.ReactNode; text?: string; img: string; alt: string; children?: React.ReactNode; light?: boolean }) {
  const { light, ...rest } = props;
  return (
    <>
      <SampleHero
        {...rest}
        bg={light ? CREAM : FOREST}
        titleClass={`font-display text-[42px] leading-[1.05] font-extrabold tracking-tight md:text-[56px] ${light ? "" : "text-white"}`}
        textClass={light ? "" : "text-white/85"}
      />
      <Wave fill={CREAM} from={light ? CREAM : FOREST} />
    </>
  );
}

/** Green wave between sections. */
export function Wave({ fill, from }: { fill: string; from: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none" className="block h-[40px] w-full md:h-[70px]" style={{ background: from }}>
      <path d="M0 40 C 300 0, 600 70, 900 35 C 1150 5, 1300 30, 1440 20 L1440 70 L0 70 Z" fill="#9CC46B" opacity="0.6" />
      <path d="M0 55 C 320 20, 640 80, 960 45 C 1180 25, 1320 50, 1440 40 L1440 70 L0 70 Z" fill={fill} />
    </svg>
  );
}

export function QuoteBand() {
  return (
    <section className="bg-[#12301C] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 px-5 py-10 md:px-8">
        <div>
          <h2 className="m-0 font-display text-[28px] font-extrabold md:text-[34px]">Ready to transform your outdoor space?</h2>
          <p className="m-0 mt-1 text-[18px] text-white/85">Free site visit and no-obligation quote.</p>
        </div>
        <a href={`${BASE}/quote`} className={BTN}>
          Get a Quote →
        </a>
      </div>
    </section>
  );
}

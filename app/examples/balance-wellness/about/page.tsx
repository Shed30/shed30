import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import { IMG } from "../data";
import { H2 } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function BalanceAbout() {
  return (
    <>
      <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:px-8 md:py-20">
        <div>
          <h1 className="m-0 font-serif text-[46px] font-normal md:text-[60px]">About Balance</h1>
          <p className="mt-5 mb-0 text-[18px] leading-relaxed">
            Balance Health &amp; Wellness was created to support whole-person wellbeing, helping you feel stronger, calmer
            and more energised in everyday life.
          </p>
          <h2 className={`${H2} mt-10 text-[30px] md:text-[34px]`}>Our Approach</h2>
          <p className="mt-3 mb-0 text-[18px] leading-relaxed">
            We combine movement, relaxation, good nutrition and mindful practices to create practical, sustainable changes
            for lasting wellbeing.
          </p>
        </div>
        <img
          src={`${IMG}/fern.webp`}
          alt="An unfurling fern frond"
          className="block aspect-[4/5] w-full rounded-[48%_52%_40%_60%/55%_40%_60%_45%] object-cover shadow-[0_20px_50px_rgba(47,79,43,0.2)]"
        />
      </section>
      <section className="bg-[#E3E8D6]">
        <IconStrip
          iconClass="text-[#3F6B3A]"
          labelClass="font-serif text-[22px]"
          subClass="text-[15px] text-[#5B6657]"
          className="py-12"
          items={[
            ["heart", "Holistic Care", "Supporting your whole wellbeing."],
            ["sprout", "Personalised Support", "Guidance that fits your life."],
            ["people", "A Welcoming Space", "Inclusive, supportive and down to earth."],
          ]}
        />
      </section>
    </>
  );
}

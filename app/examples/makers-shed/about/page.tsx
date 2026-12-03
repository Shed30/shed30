import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG } from "../data";
import { BTN, PaperNote } from "../ui";

export const metadata: Metadata = { title: "Our Story" };

export default function MakersAbout() {
  return (
    <>
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
        <img src={`${IMG}/shed.webp`} alt="A rustic timber shed with open doors and shelves of handmade goods" className="block aspect-[4/5] w-full rounded-lg object-cover" />
        <PaperNote>
          <h1 className="m-0 font-serif text-[44px] font-normal md:text-[52px]">Our Story</h1>
          <p className="mt-4 mb-0 text-[18px] leading-relaxed">
            The Maker&apos;s Shed is a creative space and online store celebrating handmade, locally crafted goods.
          </p>
          <p className="mt-4 mb-0 text-[18px] leading-relaxed">
            We support makers, share skills and bring people together through a love of creating with our hands. Twelve
            local makers sell through the shed, and every one of them teaches.
          </p>
          <a href={`${BASE}/shop`} className={`${BTN} mt-6`}>
            Meet the Makers →
          </a>
        </PaperNote>
      </section>
      <section className="bg-[#DDE5D0]">
        <IconStrip
          iconClass="text-[#2E5A32]"
          labelClass="text-[18px] font-semibold"
          className="py-12"
          items={[
            ["people", "Support Local Makers"],
            ["leaf", "Sustainable Practices"],
            ["refresh", "Small Batch & Ethical"],
            ["heart", "Community Focused"],
          ]}
        />
      </section>
    </>
  );
}

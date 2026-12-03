import type { Metadata } from "next";
import { IMG } from "../data";
import { IconRow, Wave } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function TuiRidgeAbout() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={`${IMG}/tui.webp`} alt="A tūī perched on red flax flowers with mountains behind" className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[50%]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#FAF8F3_0%,#FAF8F3_48%,rgba(250,248,243,0.4)_58%,rgba(250,248,243,0)_70%)] max-md:bg-[rgba(250,248,243,0.86)]"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 pt-16 pb-32 md:px-8 md:pt-24 md:pb-40">
          <h1 className="m-0 font-serif text-[46px] font-normal md:text-[62px]">Our Story</h1>
          <p className="mt-5 mb-0 max-w-[480px] text-[18px] leading-relaxed">
            Tui Ridge Retreat began with a simple idea: to create a place where people can slow down, breathe deeply
            and enjoy the beauty of New Zealand&apos;s high country.
          </p>
          <p className="mt-4 mb-0 max-w-[480px] text-[18px] leading-relaxed">
            Set on our family property, the retreat combines comfortable, modern stays with a genuine love for this
            landscape and the native wildlife that calls it home. We&apos;ve planted over 4,000 natives since we
            started, and the tūī came back.
          </p>
        </div>
        <Wave />
      </section>
      <IconRow
        items={[
          ["people", "Family Owned", "A personal and welcoming retreat"],
          ["sprout", "Sustainably Run", "Caring for the land and environment"],
          ["mountain", "Locally Connected", "Supporting our region and community"],
        ]}
      />
    </>
  );
}

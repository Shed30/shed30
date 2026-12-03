import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import { IMG } from "../data";
import { BookBand, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function MetroAbout() {
  return (
    <>
      <Hero
        title="About Us"
        text="A local, trusted auto service centre providing honest advice, reliable workmanship and great service."
        img={`${IMG}/mechanic.webp`}
        alt="A smiling mechanic with arms crossed in the workshop"
        photoClass="object-[center_15%]"
      />
      <section className="bg-white">
        <IconStrip
          iconClass="text-[#E21F26]"
          labelClass="font-display text-[20px] font-extrabold"
          subClass="text-[15px] text-[#4B5157]"
          className="py-12"
          items={[
            ["people", "Experienced Team", "Qualified, friendly mechanics who care about your vehicle."],
            ["shield", "Honest Advice", "Clear, practical guidance with no unnecessary upselling."],
            ["pin", "Locally Owned", "Proudly supporting our local community in New Zealand."],
          ]}
        />
      </section>
      <section className="mx-auto max-w-[860px] px-5 py-16 md:px-8">
        <h2 className={H2}>Twenty years under the bonnet</h2>
        <p className="mt-5 mb-0 text-[18px] leading-relaxed text-[#4B5157]">
          Metro Auto Care opened with two service bays and a lot of word-of-mouth. Today there are six bays, a team of nine
          and customers who&apos;ve been bringing their cars to us for longer than some of our apprentices have been alive.
        </p>
        <p className="mt-4 mb-0 text-[18px] leading-relaxed text-[#4B5157]">
          What hasn&apos;t changed is how we work: we tell you what we find, show you the old parts, and only do the work
          you&apos;ve agreed to.
        </p>
      </section>
      <BookBand />
    </>
  );
}

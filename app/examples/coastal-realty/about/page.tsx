import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG } from "../data";
import { BTN, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function CoastalAbout() {
  return (
    <>
      <Hero
        title="About Coastal Realty"
        text="We're a locally owned and operated real estate agency, passionate about the Bay of Plenty and the unique coastal lifestyle it offers."
        img={`${IMG}/about.webp`}
        alt="Mount Maunganui above a curved sandy beach"
      />
      <section className="bg-white">
        <IconStrip
          iconClass="text-[#0F5E6A]"
          labelClass="text-[18px] font-semibold"
          subClass="text-[15px] text-[#5B6B78]"
          items={[
            ["people", "Local & Independent", "Proudly part of the community."],
            ["leaf", "People Focused", "A friendly, honest approach."],
            ["layers", "Results Driven", "Great outcomes for our clients."],
          ]}
        />
      </section>
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:px-8">
        <img src={`${IMG}/team.webp`} alt="The Coastal Realty team" loading="lazy" className="block aspect-[2/1] w-full rounded-lg object-cover" />
        <div>
          <h2 className={H2}>Meet Our Team</h2>
          <p className="mt-4 mb-0 text-[18px] leading-relaxed text-[#3E4F5C]">
            A dedicated team with local knowledge, market expertise and a genuine passion for property.
          </p>
          <p className="mt-2 mb-0 text-[14px] text-[#5B6B78]">Sample team. These are made-up people.</p>
          <a href={`${BASE}/contact`} className={`${BTN} mt-6`}>
            Talk to the team →
          </a>
        </div>
      </section>
    </>
  );
}

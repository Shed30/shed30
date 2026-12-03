import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG } from "../data";
import { BTN, Hero } from "../ui";

export const metadata: Metadata = { title: "About Anna" };

export default function AnnaAbout() {
  return (
    <>
      <Hero
        title="About Anna"
        text="I'm Anna Reed, a New Zealand-based photographer with a love for landscapes, people and the stories that connect us to place."
        img={`${IMG}/anna.webp`}
        alt="Anna smiling outdoors with her camera"
        photoClass="object-[center_20%]"
      >
        <p className="m-0 max-w-[440px] text-[18px] leading-relaxed text-white/85">
          My photography is about more than pretty pictures. It&apos;s about capturing mood, character and a sense of
          belonging.
        </p>
        <a href={`${BASE}/contact`} className={`${BTN} mt-7`}>
          Work with me →
        </a>
      </Hero>
      <section className="border-t border-white/10 bg-[#141926]">
        <IconStrip
          iconClass="text-white"
          labelClass="text-[20px] font-semibold"
          subClass="text-[15px] text-white/70"
          className="py-12"
          items={[
            ["camera", "People & Place", "Real stories and meaningful moments."],
            ["leaf", "Aotearoa Focus", "Inspired by New Zealand's diverse landscapes."],
            ["heart", "Authentic", "Natural, relaxed and unposed."],
          ]}
        />
      </section>
    </>
  );
}

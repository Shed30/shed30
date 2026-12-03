import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import { IMG } from "../data";
import { GRAD, Hero } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function PixelForgeAbout() {
  return (
    <>
      <Hero
        title={
          <>
            About <span className={GRAD}>Pixel Forge</span>
          </>
        }
        text="We're a creative media studio that turns ideas into powerful visual stories, from film and series to animation, design and digital content."
        img={`${IMG}/about.webp`}
        alt="A film crew behind a camera rig on set"
      />
      <IconStrip
        iconClass="text-[#C084FC]"
        labelClass="font-display text-[21px] font-extrabold"
        subClass="text-[15px] text-white/70"
        className="py-14"
        items={[
          ["sun", "Creative & Curious", "Original ideas, bold storytelling and a collaborative approach."],
          ["people", "People Focused", "Stories about real people, real issues and real change."],
          ["mountain", "Impact Driven", "Content that informs, connects and leaves a lasting impression."],
        ]}
      />
    </>
  );
}

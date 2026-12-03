import type { Metadata } from "next";
import { IMG } from "../data";
import { FeatureRow, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "About Us" };

export default function LittleExplorersAbout() {
  return (
    <>
      <Hero
        title="About Us"
        text="A community-focused early learning centre with a big heart for children, whānau and our local community."
        img={`${IMG}/about.webp`}
        alt="The centre building among trees beside a carved pou"
      />
      <FeatureRow
        items={[
          ["people", "Our People", "Experienced and caring"],
          ["sprout", "Our Values", "Respect, inclusion and belonging"],
          ["heart", "Our Approach", "Play, explore and discover"],
          ["tree", "Our Community", "Connected, local and supportive"],
        ]}
      />
      <section className="mx-auto max-w-[860px] px-5 py-20 md:px-8">
        <h2 className={H2}>Our story</h2>
        <p className="mt-5 mb-0 text-[18px] leading-relaxed text-[#3A4870]">
          Little Explorers opened in 2012, started by two teachers who wanted a centre where children spend most of the day
          outside, and where families feel part of the place. Our curriculum follows Te Whāriki, and our teachers are all
          qualified and registered.
        </p>
        <p className="mt-4 mb-0 text-[18px] leading-relaxed text-[#3A4870]">
          We work closely with local kura and schools, our neighbours at the community garden and the whānau who make
          this place what it is.
        </p>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { IMG } from "../data";
import { IconRow } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function FlowerRoomAbout() {
  return (
    <>
      <section className="bg-[#F6ECE6]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <h1 className="m-0 font-serif text-[44px] leading-tight font-normal md:text-[56px]">Our Story</h1>
            <p className="mt-5 mb-0 text-[18px] leading-relaxed">
              The Flower Room began with a simple idea: to share a love of flowers and bring a little more beauty into
              everyday life.
            </p>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed">
              We&apos;re a local, independent florist passionate about seasonal blooms, thoughtful design and personal
              service. Most of our flowers come from growers within an hour of the shop, and we know most of our
              customers by name.
            </p>
            <p className="mt-6 mb-0 font-script text-[40px] text-[#8B4A56]">The Flower Room Team ♡</p>
          </div>
          <img
            src={`${IMG}/shopfront.webp`}
            alt="The Flower Room shopfront with flowers at the door"
            className="block aspect-[5/6] w-full rounded-lg object-cover shadow-[0_20px_50px_rgba(94,47,57,0.18)]"
          />
        </div>
      </section>

      <IconRow
        items={[
          ["sprout", "Locally Sourced", "We support local growers whenever possible."],
          ["heart", "Thoughtful Design", "Beautiful, unique flowers for every occasion."],
          ["flower", "Friendly Service", "A small team who genuinely care."],
        ]}
      />

      <section className="mx-auto max-w-[820px] px-5 py-20 text-center md:px-8">
        <p className="m-0 font-serif text-[28px] leading-snug italic md:text-[34px]">
          &ldquo;Flowers say what words sometimes can&apos;t. We&apos;re just here to help them say it well.&rdquo;
        </p>
      </section>
    </>
  );
}

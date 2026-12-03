import type { Metadata } from "next";
import { BASE, IMG } from "../data";
import { Hero } from "../ui";
import Gallery from "./Gallery";

export const metadata: Metadata = { title: "Gallery" };

export default function AnnaPortfolio() {
  return (
    <>
      <Hero
        title="Gallery"
        text="A collection of my favourite work across Aotearoa and beyond."
        img={`${IMG}/landscape-wide.webp`}
        alt="Snow-capped mountains reflected in a still lake"
      >
        <a href={`${BASE}/portfolio/landscapes`} className="font-semibold text-[#E06C8A]">
          View the Landscapes series →
        </a>
      </Hero>
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8">
        <Gallery />
      </section>
    </>
  );
}

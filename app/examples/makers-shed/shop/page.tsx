import type { Metadata } from "next";
import { IMG } from "../data";
import { Hero } from "../ui";
import ShopGrid from "./ShopGrid";

export const metadata: Metadata = { title: "Shop Handmade" };

export default function MakersShop() {
  return (
    <>
      <Hero
        title="Shop Handmade"
        text="A curated collection of locally made ceramics, textiles, woodwork and more."
        img={`${IMG}/shop-hero.webp`}
        alt="Woven textiles with tassels in blue, cream and mustard"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8">
        <ShopGrid />
      </section>
    </>
  );
}

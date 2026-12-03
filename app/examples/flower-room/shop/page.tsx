import type { Metadata } from "next";
import ShopGrid from "./ShopGrid";

export const metadata: Metadata = { title: "Shop" };

export default function FlowerRoomShop() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
      <h1 className="m-0 mb-10 font-serif text-[42px] font-normal md:text-[52px]">Shop Our Flowers</h1>
      <ShopGrid />
    </section>
  );
}

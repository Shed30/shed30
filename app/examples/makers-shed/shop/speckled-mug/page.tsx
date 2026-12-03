import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import { BASE, IMG } from "../../data";
import AddToCart from "./AddToCart";

export const metadata: Metadata = { title: "Speckled Mug" };

const points: [LineIconName, string][] = [
  ["check", "Handmade in NZ"],
  ["refresh", "Food safe and dishwasher friendly"],
  ["gift", "A great gift for any occasion"],
];

const more: [string, string][] = [
  ["Details", "Stoneware clay, speckled glaze. Holds about 350 ml. Approx 9 cm tall. Made by Clay & Co in Tauranga."],
  ["Care Instructions", "Dishwasher and microwave safe. Avoid sudden temperature changes, like boiling water into a cold mug straight from the fridge."],
  ["Shipping & Returns", "Ships in 2 to 3 working days, packed in recycled paper. Free NZ shipping over $100. Returns within 14 days."],
];

export default function SpeckledMug() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-[#6B6250]">
        <a href={`${BASE}/shop`} className="text-[#6B6250]">
          Shop
        </a>{" "}
        › Ceramics › Speckled Mug
      </nav>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <img src={`${IMG}/mug-large.webp`} alt="A blue speckled handmade mug on a timber table" className="block aspect-square w-full rounded-lg object-cover" />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {["mug-large", "speckled-mug", "bowls", "hero"].map((n) => (
              <img key={n} src={`${IMG}/${n}.webp`} alt="" className="block aspect-square w-full rounded object-cover" />
            ))}
          </div>
        </div>
        <div>
          <h1 className="m-0 font-serif text-[42px] font-normal md:text-[50px]">Speckled Mug</h1>
          <p className="m-0 mt-1 text-[26px] font-semibold">$28.00</p>
          <p className="mt-4 mb-0 text-[17px] leading-relaxed">
            A handcrafted ceramic mug with a natural speckled glaze. Each piece is unique, with its own subtle variations
            in colour and texture.
          </p>
          <ul className="m-0 mt-5 list-none space-y-2 p-0 text-[16px]">
            {points.map(([icon, t]) => (
              <li key={t} className="flex items-center gap-2.5">
                <LineIcon name={icon} size={20} className="text-[#2E5A32]" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <AddToCart />
          </div>
          <div className="mt-4 border-t border-[#E3D9C4]">
            {more.map(([t, d]) => (
              <details key={t} className="group border-b border-[#E3D9C4] py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {t} <span className="transition-transform group-open:rotate-180">⌄</span>
                </summary>
                <p className="m-0 mt-2 text-[16px] text-[#4F4838]">{d}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import LineIcon from "@/components/examples/LineIcon";
import { products, type Category } from "../data";

const CATS: ("All Flowers" | Category)[] = ["All Flowers", "Bouquets", "Arrangements", "Plants"];

export default function ShopGrid() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All Flowers");
  const [basket, setBasket] = useState<string[]>([]);
  const shown = cat === "All Flowers" ? products : products.filter((p) => p.category === cat);
  const total = basket.reduce((sum, n) => sum + (products.find((p) => p.name === n)?.price ?? 0), 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <aside className="space-y-6">
        <div>
          <h2 className="m-0 mb-3 text-[16px] font-semibold">Shop by category</h2>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 lg:flex-col lg:gap-1">
            {CATS.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={`w-full cursor-pointer rounded-md border-0 px-3.5 py-2 text-left text-[15px] ${
                    cat === c ? "bg-[#F0DED8] font-semibold text-[#5E2F39]" : "bg-transparent text-[#3A2A2C] hover:bg-[#F6ECE6]"
                  }`}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-[#EADCD5] bg-white p-5 text-center">
          <LineIcon name="van" size={34} stroke={1.3} className="mx-auto text-[#8B4A56]" />
          <p className="m-0 mt-2 font-serif text-[19px]">Same-day delivery</p>
          <p className="m-0 text-[14px] text-[#6E5A5D]">Order by 1pm, Tauranga and Mount Maunganui</p>
        </div>

        <div className="rounded-lg bg-[#5E2F39] p-5 text-[#FBF7F3]" aria-live="polite">
          <p className="m-0 flex items-center gap-2 font-semibold">
            <LineIcon name="cart" size={20} /> Your basket
          </p>
          {basket.length === 0 ? (
            <p className="m-0 mt-2 text-[14px] opacity-80">Nothing in here yet.</p>
          ) : (
            <>
              <ul className="m-0 mt-2 list-none space-y-1 p-0 text-[14px]">
                {basket.map((n, i) => (
                  <li key={`${n}-${i}`}>{n}</li>
                ))}
              </ul>
              <p className="m-0 mt-3 border-t border-white/20 pt-2 font-semibold">Total ${total}</p>
              <p className="m-0 mt-1 text-[12px] opacity-70">Sample shop. Checkout isn&apos;t connected.</p>
              <button
                type="button"
                onClick={() => setBasket([])}
                className="mt-3 cursor-pointer border-0 bg-transparent p-0 text-[13px] text-[#F3C9CF] underline"
              >
                Empty basket
              </button>
            </>
          )}
        </div>
      </aside>

      <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((p) => (
          <li key={p.name} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(94,47,57,0.08)]">
            <img src={p.img} alt={p.name} loading="lazy" className="block aspect-square w-full object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="m-0 font-serif text-[21px] font-normal">{p.name}</h3>
              <p className="m-0 mt-1 flex-1 text-[15px] text-[#6E5A5D]">{p.text}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[18px] font-semibold">${p.price}.00</span>
                <button
                  type="button"
                  onClick={() => setBasket((b) => [...b, p.name])}
                  className="cursor-pointer rounded-md border-0 bg-[#8B4A56] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#743B46]"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

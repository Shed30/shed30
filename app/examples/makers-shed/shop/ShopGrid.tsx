"use client";

import { useState } from "react";
import LineIcon from "@/components/examples/LineIcon";
import { addToBasket } from "../Basket";
import { BASE, products, type Category } from "../data";

const TABS: ("All" | Category)[] = ["All", "Ceramics", "Textiles", "Wood", "Home & Gifts"];

export default function ShopGrid() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [added, setAdded] = useState("");
  const shown = tab === "All" ? products : products.filter((p) => p.category === tab);

  return (
    <>
      <div role="group" aria-label="Filter products" className="mb-8 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`cursor-pointer rounded-md border-0 px-5 py-2 text-[15px] ${tab === t ? "bg-[#2E5A32] font-semibold text-white" : "bg-[#EDE5D3] text-[#1F2A1F] hover:bg-[#E3D9C4]"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="m-0 mb-4 min-h-6 text-[15px] text-[#2E5A32]">
        {added && `${added} added to your basket. (Sample shop, checkout isn't connected.)`}
      </p>
      <ul className="m-0 grid list-none grid-cols-2 gap-5 p-0 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p) => (
          <li key={p.slug} className="overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(46,63,44,0.08)]">
            <a href={`${BASE}/shop/speckled-mug`} className="block">
              <img src={p.img} alt={p.name} loading="lazy" className="block aspect-square w-full object-cover" />
            </a>
            <div className="p-4">
              <p className="m-0 text-[13px] text-[#6B6250]">{p.maker}</p>
              <h2 className="m-0 font-serif text-[19px] font-normal">{p.name}</h2>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[16px] font-semibold">${p.price}.00</span>
                <button
                  type="button"
                  aria-label={`Add ${p.name} to basket`}
                  onClick={() => {
                    addToBasket();
                    setAdded(p.name);
                  }}
                  className="cursor-pointer rounded-md border border-[#2E5A32] bg-transparent p-1.5 text-[#2E5A32] hover:bg-[#2E5A32] hover:text-white"
                >
                  <LineIcon name="cart" size={20} />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

"use client";

import { useState } from "react";
import LineIcon from "@/components/examples/LineIcon";
import { addToBasket } from "../../Basket";

export default function AddToCart() {
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-md border border-[#D9CFB9] bg-white">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="cursor-pointer border-0 bg-transparent px-3.5 py-2 text-[20px]">
            −
          </button>
          <span className="w-8 text-center text-[17px]" aria-live="polite" aria-label={`Quantity ${qty}`}>
            {qty}
          </span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="cursor-pointer border-0 bg-transparent px-3.5 py-2 text-[20px]">
            +
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            addToBasket(qty);
            setMsg(`${qty} added to your basket. Sample shop, checkout isn't connected.`);
          }}
          className="flex cursor-pointer items-center gap-2 rounded-md border-0 bg-[#2E5A32] px-6 py-3 text-[16px] font-semibold text-white hover:bg-[#244827]"
        >
          <LineIcon name="cart" size={20} /> Add to Cart
        </button>
      </div>
      <p aria-live="polite" className="m-0 mt-3 min-h-6 text-[15px] text-[#2E5A32]">
        {msg}
      </p>
    </div>
  );
}

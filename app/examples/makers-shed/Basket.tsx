"use client";

import { useEffect, useState } from "react";
import LineIcon from "@/components/examples/LineIcon";

// Tiny basket for the sample shop. Items are counted in this browser tab only.
const EVENT = "makers-basket";

export function addToBasket(qty = 1) {
  const w = window as unknown as { __makersBasket?: number };
  w.__makersBasket = (w.__makersBasket ?? 0) + qty;
  window.dispatchEvent(new Event(EVENT));
}

export default function BasketIcon() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const read = () => setN((window as unknown as { __makersBasket?: number }).__makersBasket ?? 0);
    read();
    window.addEventListener(EVENT, read);
    return () => window.removeEventListener(EVENT, read);
  }, []);
  return (
    <span className="relative inline-flex text-[#1F2A1F]" aria-label={`Basket, ${n} item${n === 1 ? "" : "s"}`} role="status">
      <LineIcon name="cart" size={24} />
      {n > 0 && (
        <span className="absolute -top-2 -right-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8F6428] px-1 text-[11px] font-bold text-white">{n}</span>
      )}
    </span>
  );
}

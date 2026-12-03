import type { Metadata } from "next";
import { forSale } from "../data";
import Search from "../Search";

export const metadata: Metadata = { title: "Properties for Sale" };

export default function CoastalBuy() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-14 md:px-8">
      <h1 className="m-0 font-serif text-[44px] font-normal md:text-[56px]">Properties for Sale</h1>
      <p className="mt-3 mb-8 text-[18px] text-[#3E4F5C]">Explore our current listings, from coastal homes to lifestyle properties.</p>
      <Search
        listings={forSale}
        ranges={[
          ["Under $1m", 0, 999999],
          ["$1m to $1.5m", 1000000, 1500000],
          ["$1.5m to $2m", 1500001, 2000000],
          ["Over $2m", 2000001, 99999999],
        ]}
      />
    </section>
  );
}

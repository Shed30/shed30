import type { Metadata } from "next";
import { forRent } from "../data";
import Search from "../Search";

export const metadata: Metadata = { title: "Rental Properties" };

export default function CoastalRent() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
      <h1 className="m-0 font-serif text-[44px] font-normal md:text-[56px]">Rental Properties</h1>
      <p className="mt-3 mb-8 text-[18px] text-[#3E4F5C]">Quality homes for long-term living by the coast.</p>
      <Search
        rent
        listings={forRent}
        ranges={[
          ["Under $650 a week", 0, 649],
          ["$650 to $750 a week", 650, 750],
          ["Over $750 a week", 751, 99999],
        ]}
      />
    </section>
  );
}

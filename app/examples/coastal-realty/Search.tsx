"use client";

import { useState } from "react";
import { LOCATIONS, type Listing } from "./data";
import ListingCard from "./ListingCard";

const SEL = "rounded-md border border-[#D3DAE0] bg-white px-3 py-2.5 text-[15px] text-[#12344D] outline-none focus:border-[#0F5E6A]";

// Property search for the sample site. Filters the made-up listings in this browser.
export default function Search({ listings, rent, ranges }: { listings: Listing[]; rent?: boolean; ranges: [string, number, number][] }) {
  const [loc, setLoc] = useState("");
  const [type, setType] = useState("");
  const [range, setRange] = useState("");
  const [applied, setApplied] = useState({ loc: "", type: "", range: "" });

  const r = ranges.find(([label]) => label === applied.range);
  const shown = listings.filter(
    (l) => (!applied.loc || l.place === applied.loc) && (!applied.type || l.type === applied.type) && (!r || (l.price >= r[1] && l.price <= r[2])),
  );

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setApplied({ loc, type, range });
        }}
        className="mb-8 grid gap-3 rounded-xl bg-white p-4 shadow-[0_10px_30px_rgba(18,52,77,0.08)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
      >
        <label className="sr-only" htmlFor="s-loc">Location</label>
        <select id="s-loc" value={loc} onChange={(e) => setLoc(e.target.value)} className={SEL}>
          <option value="">All Locations</option>
          {LOCATIONS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="s-type">Property type</label>
        <select id="s-type" value={type} onChange={(e) => setType(e.target.value)} className={SEL}>
          <option value="">Property Type</option>
          {["House", "Townhouse", "Lifestyle"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="s-range">{rent ? "Rent range" : "Price range"}</label>
        <select id="s-range" value={range} onChange={(e) => setRange(e.target.value)} className={SEL}>
          <option value="">{rent ? "Rent Range" : "Price Range"}</option>
          {ranges.map(([label]) => (
            <option key={label}>{label}</option>
          ))}
        </select>
        <button type="submit" className="cursor-pointer rounded-md border-0 bg-[#0F5E6A] px-6 py-2.5 text-[15px] font-semibold text-white hover:bg-[#0B4A53]">
          Search
        </button>
      </form>
      <p aria-live="polite" className="m-0 mb-4 text-[15px] text-[#5B6B78]">
        {shown.length} {shown.length === 1 ? "property" : "properties"} found. Sample listings.
      </p>
      <div className={`grid gap-6 sm:grid-cols-2 ${rent ? "lg:grid-cols-3" : ""}`}>
        {shown.map((l) => (
          <ListingCard key={l.title} l={l} rent={rent} />
        ))}
      </div>
      {shown.length === 0 && <p className="m-0 rounded-lg bg-white p-6 text-center">Nothing matches yet. Try a wider search.</p>}
    </>
  );
}

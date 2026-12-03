"use client";

import { useState } from "react";
import { stays } from "../data";

const FIELD =
  "w-full rounded-md border border-[#D8D3C6] bg-white px-3 py-2.5 text-[16px] outline-none focus:border-[#0F5257] focus:ring-2 focus:ring-[#0F5257]/20";

// Availability search for the sample site. Every stay shows as available.
export default function Availability() {
  const [result, setResult] = useState<{ nights: number; guests: number } | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const a = new Date(String(f.get("arrival")));
          const d = new Date(String(f.get("departure")));
          const nights = Math.round((d.getTime() - a.getTime()) / 86400000);
          if (!(nights > 0)) {
            setError("Please choose a departure date after your arrival date.");
            setResult(null);
            return;
          }
          setError("");
          setResult({ nights, guests: Number(f.get("guests")) });
        }}
        className="grid gap-4 rounded-xl bg-white p-5 shadow-[0_16px_44px_rgba(15,58,61,0.16)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.6fr_auto] lg:items-end"
      >
        <div>
          <label htmlFor="arrival" className="mb-1.5 block text-[14px] font-semibold">
            Arrival
          </label>
          <input id="arrival" name="arrival" type="date" required className={FIELD} />
        </div>
        <div>
          <label htmlFor="departure" className="mb-1.5 block text-[14px] font-semibold">
            Departure
          </label>
          <input id="departure" name="departure" type="date" required className={FIELD} />
        </div>
        <div>
          <label htmlFor="guests" className="mb-1.5 block text-[14px] font-semibold">
            Guests
          </label>
          <select id="guests" name="guests" defaultValue="2" className={FIELD}>
            {[1, 2, 3, 4].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="cursor-pointer rounded-md border-0 bg-[#0F5257] px-6 py-3 text-[16px] font-semibold text-white hover:bg-[#0A3E42]">
          Check Availability →
        </button>
      </form>

      <div aria-live="polite">
        {error && <p className="m-0 mt-4 rounded-md bg-[#FBE9E4] px-4 py-3 text-[#8A2E1C]">{error}</p>}
        {result && (
          <div className="mt-6 space-y-3">
            <p className="m-0 text-[15px] text-[#5C6767]">
              {result.nights} night{result.nights > 1 ? "s" : ""}, {result.guests} guest{result.guests > 1 ? "s" : ""}. This is a sample site, so
              availability is made up and nothing is booked.
            </p>
            {stays
              .filter((s) => s.guests >= result.guests)
              .map((s) => (
                <div key={s.name} className="flex flex-wrap items-center gap-4 rounded-lg bg-white p-3 shadow-[0_6px_18px_rgba(15,58,61,0.08)]">
                  <img src={s.img} alt="" className="h-16 w-24 rounded object-cover" />
                  <div className="flex-1">
                    <p className="m-0 font-serif text-[20px]">{s.name}</p>
                    <p className="m-0 text-[14px] text-[#5C6767]">Available · ${s.price} a night</p>
                  </div>
                  <p className="m-0 text-[18px] font-semibold">${s.price * result.nights} total</p>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

import type { Listing } from "./data";

export function money(n: number) {
  return `$${n.toLocaleString("en-NZ")}`;
}

export default function ListingCard({ l, rent }: { l: Listing; rent?: boolean }) {
  return (
    <article className="overflow-hidden rounded-lg border border-[#E3E6E8] bg-white shadow-[0_8px_24px_rgba(18,52,77,0.07)]">
      <img src={l.img} alt={l.title} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
      <div className="p-5">
        <p className="m-0 text-[14px] text-[#5B6B78]">
          {l.place} <span className="text-[#C3CBD1]">|</span> {l.type}
        </p>
        <h3 className="m-0 mt-1 text-[17px] font-semibold text-[#12344D]">{l.title}</h3>
        <p className="m-0 mt-3 font-display text-[22px] font-extrabold text-[#12344D]">
          {money(l.price)}
          {rent && <span className="text-[15px] font-semibold"> per week</span>}
        </p>
        <p className="m-0 mt-1 text-[15px] text-[#3E4F5C]">
          {l.beds} bed · {l.baths} bath · {l.cars} car
        </p>
      </div>
    </article>
  );
}

import LineIcon from "@/components/examples/LineIcon";
import { BASE, stays } from "./data";

export default function StayCard({ stay, full }: { stay: (typeof stays)[number]; full?: boolean }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_10px_30px_rgba(15,58,61,0.1)]">
      <img src={stay.img} alt={stay.name} loading="lazy" className="block aspect-[4/3] w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="m-0 font-serif text-[25px] font-normal">{stay.name}</h3>
        <p className="m-0 mt-2 text-[16px] text-[#5C6767]">{stay.text}</p>
        <div className="mt-4 flex gap-5 text-[14px] text-[#3B4848]">
          <span className="flex items-center gap-1.5">
            <LineIcon name="user" size={18} /> {stay.guests} guests
          </span>
          <span className="flex items-center gap-1.5">
            <LineIcon name="bed" size={18} /> {stay.beds} bedroom{stay.beds > 1 ? "s" : ""}
          </span>
        </div>
        {full && (
          <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-1.5 border-t border-[#ECE7DC] p-0 pt-4 text-[15px]">
            {stay.features.map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <LineIcon name="check" size={16} className="text-[#0F5257]" />
                {f}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-[15px] text-[#5C6767]">
            from <strong className="text-[19px] text-[#1E2B2C]">${stay.price}</strong> / night
          </span>
          <a
            href={full ? `${BASE}/book` : `${BASE}/stays`}
            className="rounded-md bg-[#0F5257] px-4 py-2 text-[14px] font-semibold text-white no-underline hover:bg-[#0A3E42] hover:text-white"
          >
            {full ? "Book this stay →" : "View Details →"}
          </a>
        </div>
      </div>
    </article>
  );
}

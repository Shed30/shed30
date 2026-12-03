import type { Metadata } from "next";
import { team } from "../data";
import { CARD, TalkBand } from "../ui";

export const metadata: Metadata = { title: "Meet the Team" };

export default function HarbourPointTeam() {
  return (
    <>
      <section className="bg-[#EEF5FC]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
          <h1 className="m-0 font-display text-[42px] font-extrabold tracking-tight text-[#0D3B78] md:text-[56px]">Meet the Team</h1>
          <p className="mt-4 mb-10 max-w-[560px] text-[18px] text-[#4A5A73]">
            A friendly, experienced team who are here to support you and your business.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((p) => (
              <article key={p.name} className={`${CARD} overflow-hidden`}>
                <img src={p.img} alt={p.name} loading="lazy" className="block aspect-[5/4] w-full object-cover object-top" />
                <div className="p-6">
                  <h2 className="m-0 font-display text-[22px] font-extrabold text-[#0D3B78]">{p.name}</h2>
                  <p className="m-0 text-[15px] font-semibold text-[#0E5BB5]">{p.role}</p>
                  <p className="m-0 mt-3 text-[16px] text-[#4A5A73]">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="m-0 mt-6 text-[14px] text-[#4A5A73]">Sample team. These are made-up people.</p>
        </div>
      </section>
      <TalkBand />
    </>
  );
}

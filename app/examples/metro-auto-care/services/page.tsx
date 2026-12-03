import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import { IMG, services } from "../data";
import { BookBand, Hero, RedLine } from "../ui";

export const metadata: Metadata = { title: "Services" };

export default function MetroServices() {
  return (
    <>
      <Hero
        title={
          <>
            Our Services
            <RedLine />
          </>
        }
        text="Quality servicing, repairs and maintenance to keep you on the road."
        img={`${IMG}/services-hero.webp`}
        alt="A winding coastal road through green hills"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.name} className="grid overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:grid-cols-[0.9fr_1.1fr]">
              <img src={s.img} alt={s.name} loading="lazy" className="block h-full min-h-[180px] w-full object-cover" />
              <div className="flex flex-col p-6">
                <div className="flex items-center gap-2.5">
                  <LineIcon name={s.icon} size={26} stroke={2} className="text-[#E21F26]" />
                  <h2 className="m-0 font-display text-[22px] font-extrabold">{s.name}</h2>
                </div>
                <p className="m-0 mt-3 flex-1 text-[16px] leading-normal text-[#4B5157]">{s.text}</p>
                <p className="m-0 mt-4 font-display text-[15px] font-bold tracking-wide text-[#E21F26] uppercase">{s.from}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <BookBand />
    </>
  );
}

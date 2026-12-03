import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import { IMG, services } from "../data";
import { Hero, QuoteBand } from "../ui";

export const metadata: Metadata = { title: "Services" };

export default function GreenScapeServices() {
  return (
    <>
      <Hero light title="Our Services" text="A complete landscaping service from design to construction and ongoing care." img={`${IMG}/maintenance.webp`} alt="Lush green foliage" />
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.name} className="overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(18,48,28,0.08)]">
              <img src={s.img} alt="" loading="lazy" className="block aspect-[16/9] w-full object-cover" />
              <div className="p-5">
                <div className="flex items-center gap-2.5">
                  <LineIcon name={s.icon} size={24} className="text-[#4E9A2A]" />
                  <h2 className="m-0 font-display text-[20px] font-extrabold">{s.name}</h2>
                </div>
                <p className="m-0 mt-2 text-[16px] text-[#4C5A48]">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <QuoteBand />
    </>
  );
}

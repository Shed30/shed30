import type { Metadata } from "next";
import { IMG, services } from "../data";
import { Hero } from "../ui";

export const metadata: Metadata = { title: "Services" };

export default function PixelForgeServices() {
  return (
    <>
      <Hero title="Our Services" text="End-to-end creative media, from concept to final delivery." img={`${IMG}/services-hero.webp`} alt="A drone flying over mountains at dusk" />
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.name} className="overflow-hidden rounded-xl border border-white/10 bg-[#17132E]">
              <img src={s.img} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <h2 className="m-0 font-display text-[20px] font-extrabold">{s.name}</h2>
                <p className="m-0 mt-1 text-[16px] text-white/75">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

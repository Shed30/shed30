import type { Metadata } from "next";
import { BASE, IMG, services } from "../data";
import { Hero } from "../ui";

export const metadata: Metadata = { title: "Services" };

export default function BalanceServices() {
  return (
    <>
      <Hero title="Our Services" text="Tailored support for your health and wellbeing." img={`${IMG}/plant.webp`} alt="A green plant and rolled white towels" />
      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.name} className="grid overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(47,79,43,0.08)] sm:grid-cols-[0.9fr_1.1fr]">
              <img src={s.img} alt={s.name} loading="lazy" className="block h-full min-h-[200px] w-full object-cover" />
              <div className="flex flex-col p-6">
                <h2 className="m-0 font-serif text-[26px] leading-tight font-normal">{s.name}</h2>
                <p className="m-0 mt-2 font-semibold text-[#3F6B3A]">{s.text}</p>
                <p className="m-0 mt-3 flex-1 text-[16px] leading-relaxed text-[#5B6657]">{s.detail}</p>
                <a href={`${BASE}/contact#book`} className="mt-4 font-semibold text-[#2F4F2B]">
                  Book a session →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

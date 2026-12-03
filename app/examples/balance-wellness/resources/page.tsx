import type { Metadata } from "next";
import { IMG, resources } from "../data";
import { Hero } from "../ui";

export const metadata: Metadata = { title: "Resources" };

export default function BalanceResources() {
  return (
    <>
      <Hero
        title="Resources"
        text="Practical tips, guides and inspiration for a healthier, more balanced life."
        img={`${IMG}/stress.webp`}
        alt="A woman meditating on a hilltop at sunset"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {resources.map((r) => (
            <article key={r.title} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_rgba(47,79,43,0.08)]">
              <img src={r.img} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <span className="self-start rounded-full bg-[#3F6B3A] px-3 py-0.5 text-[12px] font-semibold tracking-wider text-white uppercase">{r.tag}</span>
                <h2 className="m-0 mt-3 font-serif text-[23px] leading-tight font-normal">{r.title}</h2>
                <p className="m-0 mt-2 flex-1 text-[16px] text-[#5B6657]">{r.text}</p>
                <span className="mt-4 text-[15px] font-semibold text-[#2F4F2B]">Read the guide →</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-[#2F4F2B] px-6 py-10 text-center text-white md:px-12">
          <p className="m-0 font-serif text-[28px] md:text-[34px]">A calm note, once a month</p>
          <p className="m-0 mt-2 text-white/80">Recipes, class news and one small practice to try. No spam.</p>
        </div>
      </section>
    </>
  );
}

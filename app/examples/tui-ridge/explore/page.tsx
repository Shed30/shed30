import type { Metadata } from "next";
import { BASE, IMG, explore } from "../data";
import { Hero } from "../ui";

export const metadata: Metadata = { title: "Explore" };

export default function TuiRidgeExplore() {
  return (
    <>
      <Hero
        title={
          <>
            Explore
            <br />
            the Region
          </>
        }
        text="From alpine hikes to local food and hidden swimming spots, there's so much to discover."
        img={`${IMG}/explore-hero.webp`}
        alt="Two hikers looking out over a lake and mountains"
      />
      <section className="mx-auto max-w-[1200px] px-5 pt-6 pb-20 md:px-8">
        <div className="grid gap-7 sm:grid-cols-2">
          {explore.map((e) => (
            <article key={e.title} className="grid overflow-hidden rounded-lg bg-white shadow-[0_10px_30px_rgba(15,58,61,0.1)] lg:grid-cols-2">
              <img src={e.img} alt={e.title} loading="lazy" className="block aspect-[4/3] h-full w-full object-cover" />
              <div className="p-6">
                <h2 className="m-0 font-serif text-[25px] font-normal">{e.title}</h2>
                <p className="m-0 mt-3 text-[16px] leading-relaxed text-[#5C6767]">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-14 rounded-lg bg-[#0F3A3D] px-6 py-10 text-center text-white md:px-12">
          <p className="m-0 font-serif text-[28px] md:text-[34px]">Ask us for a printed guide when you arrive.</p>
          <p className="m-0 mt-2 text-white/80">Our own walks, swims and places to eat, marked on a hand-drawn map.</p>
          <a href={`${BASE}/book`} className="mt-6 inline-block rounded-md bg-white px-6 py-3 text-[16px] font-semibold text-[#0F3A3D] no-underline hover:bg-[#F1EDE3] hover:text-[#0F3A3D]">
            Plan your stay →
          </a>
        </div>
      </section>
    </>
  );
}

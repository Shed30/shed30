import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import { IMG, news } from "../data";
import { Hero } from "../ui";

export const metadata: Metadata = { title: "News & Events" };

export default function LittleExplorersNews() {
  return (
    <>
      <Hero
        title="News & Events"
        text="Stay up to date with centre news, upcoming events and special activities at Little Explorers."
        img={`${IMG}/news-hero.webp`}
        alt="Children's painted handprints pegged on a line"
      />
      <section className="mx-auto max-w-[1200px] px-5 pb-20 md:px-8">
        <div className="grid gap-7 md:grid-cols-3">
          {news.map((n) => (
            <article key={n.title} className="overflow-hidden rounded-[28px] bg-white shadow-[0_10px_30px_rgba(28,44,91,0.1)]">
              <img src={n.img} alt={n.title} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <h2 className="m-0 font-round text-[23px] font-semibold">{n.title}</h2>
                <p className="m-0 mt-1 flex items-center gap-2 text-[15px] font-medium text-[#1E7FC1]">
                  <LineIcon name="calendar" size={18} /> {n.date}
                </p>
                <p className="m-0 mt-3 text-[16px] text-[#3A4870]">{n.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

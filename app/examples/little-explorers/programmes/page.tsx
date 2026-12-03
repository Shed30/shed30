import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import { IMG, programmes } from "../data";
import { H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Programmes" };

const day: [string, string][] = [
  ["7:30am", "Arrive, breakfast and free play"],
  ["9:30am", "Mat time: songs, stories and plans for the day"],
  ["10:00am", "Outdoor play and projects"],
  ["12:00pm", "Lunch together, then rest or quiet play"],
  ["2:30pm", "Afternoon tea and group activities"],
  ["4:00pm", "Garden time until pick-up"],
];

export default function LittleExplorersProgrammes() {
  return (
    <>
      <Hero
        title="Our Programmes"
        text="Play-based learning that supports every child's growth, curiosity and confidence."
        img={`${IMG}/programmes-hero.webp`}
        alt="A child in a sun hat looking through a magnifying glass"
      />
      <section className="mx-auto max-w-[1200px] px-5 pb-16 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {programmes.map((p) => (
            <article key={p.name} className="flex gap-5 rounded-[28px] p-7" style={{ background: p.bg }}>
              <LineIcon name={p.icon} size={56} stroke={1.6} className="shrink-0" />
              <div>
                <h2 className="m-0 font-round text-[26px] font-semibold">{p.name}</h2>
                <p className="m-0 font-round text-[16px] font-medium">{p.ages}</p>
                <p className="m-0 mt-2 text-[16px] leading-relaxed">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[900px] px-5 pb-20 md:px-8">
        <h2 className={`${H2} mb-8 text-center`}>A day at Little Explorers</h2>
        <ol className="m-0 list-none space-y-3 p-0">
          {day.map(([t, d]) => (
            <li key={t} className="flex items-center gap-5 rounded-2xl bg-white px-5 py-4 shadow-[0_6px_18px_rgba(28,44,91,0.07)]">
              <span className="w-24 shrink-0 font-round text-[18px] font-semibold text-[#1E7FC1]">{t}</span>
              <span className="text-[17px]">{d}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

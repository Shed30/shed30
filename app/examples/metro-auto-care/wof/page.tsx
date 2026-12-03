import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import { BASE, IMG } from "../data";
import { BTN, BookBand, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "WOF" };

const facts: [LineIconName, string, string][] = [
  ["calendar", "How often?", "Cars first registered in 2000 or later need one every 12 months, older cars every 6 months. A brand-new car gets its first at three years old."],
  ["check", "What's checked?", "Key safety items such as brakes, tyres, lights, steering, suspension, seatbelts and windscreen."],
  ["clipboard", "What to bring?", "Just your vehicle. We'll take care of the rest, and tell you straight away if anything needs fixing."],
  ["shield", "Why it matters?", "It helps keep you, your passengers and other road users safe, and keeps your insurance valid."],
];

export default function MetroWof() {
  return (
    <>
      <Hero
        title={
          <>
            NZ WOF
            <br />
            (Vehicle Check)
          </>
        }
        text="A Warrant of Fitness is a regular safety check to make sure your vehicle meets New Zealand's road safety standards."
        img={`${IMG}/wof.webp`}
        alt="A mechanic checking the underside of a car with a torch"
      >
        <a href={`${BASE}/book`} className={BTN}>
          Book a WOF →
        </a>
      </Hero>
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <h2 className={`${H2} mb-10`}>What you need to know</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([icon, t, d]) => (
            <article key={t} className="rounded-lg bg-white p-6 text-center shadow-[0_8px_24px_rgba(0,0,0,0.07)]">
              <LineIcon name={icon} size={44} stroke={1.6} className="mx-auto" />
              <h3 className="m-0 mt-3 font-display text-[20px] font-extrabold">{t}</h3>
              <p className="m-0 mt-2 text-[15px] leading-normal text-[#4B5157]">{d}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-6 rounded-lg border-l-4 border-[#E21F26] bg-white p-6">
          <p className="m-0 font-display text-[42px] font-extrabold text-[#E21F26]">$65</p>
          <p className="m-0 max-w-[560px] text-[17px]">
            Cars and light vans. Most WOFs take about 30 minutes, and you can wait in our lounge with free coffee and Wi-Fi.
          </p>
        </div>
      </section>
      <BookBand />
    </>
  );
}

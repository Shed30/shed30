import type { Metadata } from "next";
import { IMG, stays } from "../data";
import StayCard from "../StayCard";
import { H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Stays" };

export default function TuiRidgeStays() {
  return (
    <>
      <Hero
        title="Our Stays"
        text="Comfortable, self-contained accommodation designed for rest, adventure and connection with nature."
        img={`${IMG}/stays-hero.webp`}
        alt="Snow-capped mountains framed by native trees"
      />
      <section className="mx-auto max-w-[1200px] px-5 pt-6 pb-20 md:px-8">
        <div className="grid gap-7 md:grid-cols-3">
          {stays.map((s) => (
            <StayCard key={s.name} stay={s} full />
          ))}
        </div>
      </section>
      <section className="bg-[#EFEBE1]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <h2 className={H2}>Every stay includes</h2>
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 text-[17px]">
            {["Fast Wi-Fi", "Self check-in", "Local coffee and tea", "Fresh linen and towels", "Free parking", "Trail maps and tips"].map((f) => (
              <li key={f} className="border-b border-[#D8D1C1] pb-2">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

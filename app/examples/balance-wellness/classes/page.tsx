import type { Metadata } from "next";
import { IMG } from "../data";
import { Hero } from "../ui";
import ClassList from "./ClassList";

export const metadata: Metadata = { title: "Classes" };

export default function BalanceClasses() {
  return (
    <>
      <Hero
        title="Our Classes"
        text="Regular classes to move, recharge and feel your best."
        img={`${IMG}/classes-hero.webp`}
        alt="A woman meditating by the water at sunrise"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-12 text-center md:px-8">
        <ClassList />
        <p className="m-0 mt-8 text-[15px] text-[#5B6657]">Casual class $22 · 10-class pass $190 · First class free</p>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import ProjectGrid from "./ProjectGrid";
import { IMG } from "../data";
import { PageHero, QuoteBand } from "../ui";

export const metadata: Metadata = { title: "Projects" };

export default function RidgeviewProjects() {
  return (
    <>
      <PageHero
        title="Our Projects"
        text="A selection of recent builds, renovations and extensions around the Bay."
        img={`${IMG}/projects-hero.webp`}
        alt="Coastline and harbour with bush-covered hills"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <ProjectGrid />
      </section>
      <QuoteBand />
    </>
  );
}

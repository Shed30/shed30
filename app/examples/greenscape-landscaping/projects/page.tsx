import type { Metadata } from "next";
import { IMG } from "../data";
import { Hero, QuoteBand } from "../ui";
import ProjectGrid from "./ProjectGrid";

export const metadata: Metadata = { title: "Projects" };

export default function GreenScapeProjects() {
  return (
    <>
      <Hero light title="Our Projects" text="Real outdoor spaces, designed and built for New Zealand homes and businesses." img={`${IMG}/steps.webp`} alt="Native planting along stone garden steps" />
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8">
        <ProjectGrid />
      </section>
      <QuoteBand />
    </>
  );
}

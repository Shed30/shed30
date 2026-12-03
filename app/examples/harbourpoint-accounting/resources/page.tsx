import type { Metadata } from "next";
import { IMG } from "../data";
import { Hero, TalkBand } from "../ui";
import ArticleList from "./ArticleList";

export const metadata: Metadata = { title: "Resources" };

export default function HarbourPointResources() {
  return (
    <>
      <Hero
        title="Resources"
        text="Helpful articles, tips and tools to support your business and financial wellbeing."
        img={`${IMG}/lighthouse.webp`}
        alt="A white lighthouse on a rocky breakwater"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <ArticleList />
      </section>
      <TalkBand />
    </>
  );
}

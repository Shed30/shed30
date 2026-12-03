import type { Metadata } from "next";
import { Glow } from "../ui";
import WorkGrid from "./WorkGrid";

export const metadata: Metadata = { title: "Our Work" };

export default function PixelForgeWork() {
  return (
    <>
      <section className="bg-[radial-gradient(ellipse_at_top_right,#3B1A6E_0%,#0E0B1F_60%)]">
        <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-10 md:px-8">
          <h1 className="m-0 font-display text-[44px] font-extrabold tracking-tight md:text-[60px]">Our Work</h1>
          <p className="mt-4 mb-0 max-w-[560px] text-[18px] text-white/80">A selection of recent projects across film, series, animation and digital media.</p>
        </div>
      </section>
      <Glow />
      <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8">
        <WorkGrid />
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { BASE } from "../../data";
import Slideshow from "./Slideshow";

export const metadata: Metadata = { title: "Landscapes" };

export default function AnnaLandscapes() {
  return (
    <section className="mx-auto max-w-[1100px] px-5 py-12 md:px-8">
      <nav aria-label="Breadcrumb" className="text-[14px] text-white/70">
        <a href={`${BASE}/portfolio`} className="text-white/70 hover:text-white">
          Portfolio
        </a>{" "}
        › Landscapes
      </nav>
      <h1 className="m-0 mt-2 font-serif text-[46px] font-normal md:text-[58px]">Landscapes</h1>
      <p className="mt-3 mb-8 max-w-[520px] text-[18px] text-white/80">
        Iconic views, hidden gems and the beauty of Aotearoa&apos;s changing light.
      </p>
      <Slideshow />
    </section>
  );
}

import type { Metadata } from "next";
import { BASE, IMG } from "../data";
import { H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Prints & Services" };

const cards: [string, string, string, string, string][] = [
  ["Fine Art Prints", "Museum-quality prints on archival paper, in a range of sizes.", `${IMG}/fine-art.webp`, "Shop Prints", "#sizes"],
  ["Framing Options", "Professional framing in native timber or black, to suit your space.", `${IMG}/framing.webp`, "Learn More", "#sizes"],
  ["Custom Projects", "Photography for businesses, interiors and special projects.", `${IMG}/custom.webp`, "Get in Touch", "/contact"],
];

const sizes: [string, string, string][] = [
  ["A4 (210 x 297 mm)", "$85", "$195"],
  ["A3 (297 x 420 mm)", "$145", "$295"],
  ["A2 (420 x 594 mm)", "$240", "$450"],
  ["Panorama (300 x 900 mm)", "$290", "$540"],
];

export default function AnnaPrints() {
  return (
    <>
      <Hero
        title="Prints & Services"
        text="Bring a piece of Aotearoa into your home, workplace or special space."
        img={`${IMG}/framed-print.webp`}
        alt="A framed sunset print on a wall above a plant"
        photoClass="object-[center_35%]"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map(([t, d, img, cta, href]) => (
            <article key={t} className="overflow-hidden rounded-lg bg-white text-[#1A2030]">
              <img src={img} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <h2 className="m-0 text-[21px] font-bold">{t}</h2>
                <p className="m-0 mt-1 text-[15px] text-[#4A5161]">{d}</p>
                <a href={href.startsWith("#") ? href : BASE + href} className="mt-3 inline-block font-semibold text-[#B8405F]">
                  {cta} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="sizes" className="mx-auto max-w-[900px] scroll-mt-24 px-5 pb-20 md:px-8">
        <h2 className={`${H2} mb-6`}>Sizes and prices</h2>
        <table className="w-full border-collapse text-left text-[17px]">
          <thead>
            <tr className="border-b border-white/20 text-[14px] tracking-wider text-white/60 uppercase">
              <th className="py-3 font-semibold">Size</th>
              <th className="py-3 font-semibold">Print only</th>
              <th className="py-3 font-semibold">Framed</th>
            </tr>
          </thead>
          <tbody>
            {sizes.map(([s, p, f]) => (
              <tr key={s} className="border-b border-white/10">
                <td className="py-3">{s}</td>
                <td className="py-3">{p}</td>
                <td className="py-3">{f}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 mt-4 text-[15px] text-white/60">Free shipping within New Zealand. Sample prices.</p>
      </section>
    </>
  );
}

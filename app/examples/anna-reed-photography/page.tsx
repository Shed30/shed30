import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG, photos } from "./data";
import { BTN, H2, Hero, RoseLine } from "./ui";

export default function AnnaHome() {
  return (
    <>
      <Hero
        title={
          <>
            Landscape, people and place
            <RoseLine />
          </>
        }
        text="Photography inspired by Aotearoa's landscapes, people and everyday stories."
        img={`${IMG}/hero.webp`}
        alt="A lone tree standing in a lake at sunset"
      >
        <a href={`${BASE}/portfolio`} className={BTN}>
          Explore the Gallery →
        </a>
      </Hero>

      <section className="border-y border-white/10 bg-[#141926]">
        <IconStrip
          iconClass="text-white"
          labelClass="text-[16px] font-semibold"
          items={[
            ["mountain", "Landscapes"],
            ["people", "People"],
            ["leaf", "Nature"],
            ["camera", "Travel"],
            ["image", "Prints"],
          ]}
        />
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>Recent favourites</h2>
          <a href={`${BASE}/portfolio`} className="font-semibold text-[#E06C8A]">
            See the full gallery →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.slice(0, 6).map((p, i) => (
            <a key={p.title} href={`${BASE}/portfolio`} className={`group block overflow-hidden rounded ${i === 0 ? "aspect-[3/2] md:col-span-2 md:row-span-2 md:aspect-auto" : "aspect-[3/2]"}`}>
              <img src={p.img} alt={p.title} loading="lazy" className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#141926]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8">
          <img src={`${IMG}/framed-print.webp`} alt="A framed sunset print on a wall" loading="lazy" className="block aspect-square w-full rounded object-cover" />
          <div>
            <h2 className={H2}>Bring a piece of Aotearoa home</h2>
            <RoseLine />
            <p className="mt-6 mb-0 text-[18px] leading-relaxed text-white/80">
              Museum-quality prints in a range of sizes, framed or unframed, printed and packed here in New Zealand.
            </p>
            <a href={`${BASE}/prints`} className={`${BTN} mt-8`}>
              Shop Prints →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

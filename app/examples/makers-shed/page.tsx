import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG, products, workshops } from "./data";
import { BTN, H2, PaperNote } from "./ui";

export default function MakersHome() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#5A4632]">
        <img
          src={`${IMG}/hero.webp`}
          alt="Handmade speckled mugs on a rustic timber shelf"
          className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[58%]"
        />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#5A4632_0%,#5A4632_44%,rgba(90,70,50,0.5)_52%,rgba(90,70,50,0)_62%)] md:block" />
        <div className="relative mx-auto max-w-[1200px] px-5 py-14 md:px-8 md:py-24">
          <PaperNote>
            <h1 className="m-0 font-hand text-[52px] leading-[0.95] font-bold md:text-[62px]">
              Handmade goods with a local story
            </h1>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed">
              Unique, handcrafted pieces made with care, creativity and a love of local materials.
            </p>
            <a href={`${BASE}/shop`} className={`${BTN} mt-6`}>
              Shop the Collection →
            </a>
          </PaperNote>
        </div>
      </section>

      <section className="bg-[#DDE5D0]">
        <IconStrip
          iconClass="text-[#2E5A32]"
          labelClass="text-[17px] font-semibold"
          items={[
            ["jug", "Handmade Goods"],
            ["calendar", "Creative Workshops"],
            ["sprout", "Local Makers"],
            ["heart", "Sustainable & Unique"],
          ]}
        />
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="m-0 font-hand text-[30px] text-[#8F6428]">new on the shelves</p>
            <h2 className={H2}>Fresh from the makers</h2>
          </div>
          <a href={`${BASE}/shop`} className="font-semibold text-[#2E5A32]">
            Shop all →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <a key={p.slug} href={`${BASE}/shop/speckled-mug`} className="group block text-[#1F2A1F] no-underline hover:text-[#1F2A1F]">
              <div className="overflow-hidden rounded-lg">
                <img src={p.img} alt={p.name} loading="lazy" className="block aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="m-0 mt-3 font-serif text-[19px] font-normal">{p.name}</h3>
              <p className="m-0 text-[15px] text-[#6B6250]">${p.price}.00</p>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#EDE5D3]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <img src={`${IMG}/workshop-hero.webp`} alt="Hands shaping clay on a pottery wheel" loading="lazy" className="block aspect-[4/3] w-full rounded-lg object-cover" />
          <div>
            <p className="m-0 font-hand text-[30px] text-[#8F6428]">learn something new</p>
            <h2 className={H2}>Small-group workshops</h2>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed">
              {workshops.map((w) => w.name).join(", ")}. All materials included, no experience needed.
            </p>
            <a href={`${BASE}/workshops`} className={`${BTN} mt-7`}>
              See workshops →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

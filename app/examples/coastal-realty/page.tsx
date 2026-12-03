import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG, forSale } from "./data";
import ListingCard from "./ListingCard";
import { BTN, BTN_LIGHT, H2, Hero, TealLine } from "./ui";

export default function CoastalHome() {
  return (
    <>
      <Hero
        title={
          <>
            Find your place by the coast
            <TealLine />
          </>
        }
        text="Local knowledge. Personal service. Outstanding results."
        img={`${IMG}/hero.webp`}
        alt="Houses on a headland above a sandy beach at sunrise"
      >
        <div className="flex flex-wrap gap-3">
          <a href={`${BASE}/buy`} className={BTN}>
            Buy a Property →
          </a>
          <a href={`${BASE}/sell`} className={BTN_LIGHT}>
            Sell with Us →
          </a>
          <a href={`${BASE}/rent`} className={BTN_LIGHT}>
            Rent a Home →
          </a>
        </div>
      </Hero>
      <section className="bg-white">
        <IconStrip
          iconClass="text-[#0F5E6A]"
          labelClass="text-[17px] font-semibold"
          items={[
            ["pin", "Local Experts"],
            ["layers", "Residential & Lifestyle"],
            ["tree", "Coastal & Rural Properties"],
            ["people", "Friendly Personal Service"],
          ]}
        />
      </section>
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>Featured listings</h2>
          <a href={`${BASE}/buy`} className="font-semibold text-[#0F5E6A]">
            All properties for sale →
          </a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {forSale.slice(0, 3).map((l) => (
            <ListingCard key={l.title} l={l} />
          ))}
        </div>
      </section>
      <section className="bg-[#12344D] text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <div>
            <h2 className={H2}>Thinking of selling?</h2>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed text-white/85">
              Get a free, no-pressure appraisal from someone who knows your street, not just your suburb.
            </p>
            <a href={`${BASE}/sell`} className="mt-7 inline-block rounded-md bg-white px-6 py-3 font-semibold text-[#12344D] no-underline hover:bg-[#EEF3F6] hover:text-[#12344D]">
              Request an Appraisal →
            </a>
          </div>
          <img src={`${IMG}/sell.webp`} alt="A timber deck looking out to the sea" loading="lazy" className="block aspect-[4/3] w-full rounded-lg object-cover" />
        </div>
      </section>
    </>
  );
}

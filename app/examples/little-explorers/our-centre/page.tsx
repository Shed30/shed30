import type { Metadata } from "next";
import { BASE, IMG } from "../data";
import { BTN, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Our Centre" };

const spaces: [string, string, string][] = [
  ["Our Spaces", "Bright rooms with low shelves, real tools and space to make a mess.", `${IMG}/our-spaces.webp`],
  ["Outdoor Learning", "Logs, a mud kitchen, gardens and a big sandpit under the trees.", `${IMG}/outdoor-learning.webp`],
  ["A Safe & Nurturing Place", "Quiet corners with cushions and books for when little ones need calm.", `${IMG}/nurturing-place.webp`],
];

export default function LittleExplorersCentre() {
  return (
    <>
      <Hero
        title="Our Centre"
        text="A purpose-built, nature-rich learning environment where children feel safe, valued and inspired to explore."
        img={`${IMG}/centre-hero.webp`}
        alt="Outdoor play area with a deck, shade sail and gardens"
      />
      <section className="mx-auto max-w-[1200px] px-5 pb-16 md:px-8">
        <div className="grid gap-7 md:grid-cols-3">
          {spaces.map(([t, d, img]) => (
            <article key={t} className="overflow-hidden rounded-[28px] bg-white shadow-[0_10px_30px_rgba(28,44,91,0.1)]">
              <img src={img} alt={t} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <h2 className="m-0 font-round text-[23px] font-semibold">{t}</h2>
                <p className="m-0 mt-2 text-[16px] text-[#3A4870]">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-5 pb-20 md:px-8">
        <div className="grid gap-8 rounded-[32px] bg-[#FFE9A8] px-6 py-10 md:grid-cols-[1.2fr_1fr] md:px-12">
          <div>
            <h2 className={H2}>The details</h2>
            <p className="mt-3 mb-0 text-[18px]">Visits are welcome any weekday. Just let us know you&apos;re coming.</p>
            <a href={`${BASE}/enrol`} className={`${BTN} mt-6`}>
              Book a visit →
            </a>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-4 font-round">
            {[
              ["Open", "7:30am to 5:30pm"],
              ["Ages", "0 to 5 years"],
              ["Licensed for", "50 children"],
              ["20 Hours ECE", "Available"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white/70 p-4">
                <dt className="text-[14px] text-[#3A4870]">{k}</dt>
                <dd className="m-0 text-[19px] font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

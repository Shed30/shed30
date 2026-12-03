import IconStrip from "@/components/examples/IconStrip";
import LineIcon from "@/components/examples/LineIcon";
import { BASE, IMG, articles, services } from "./data";
import { BTN, CARD, H2, Hero, TalkBand } from "./ui";

export default function HarbourPointHome() {
  return (
    <>
      <Hero
        title="Practical advice for growing businesses"
        text="Accounting, tax and business support with a personal touch."
        img={`${IMG}/hero.webp`}
        alt="Yachts moored in a calm harbour"
      >
        <a href={`${BASE}/contact`} className={BTN}>
          Talk to Us →
        </a>
      </Hero>

      <section className="bg-[#EEF5FC] pb-4">
        <IconStrip
          iconClass="text-[#0E5BB5]"
          labelClass="font-display text-[17px] font-extrabold text-[#0D3B78]"
          subClass="text-[14px] text-[#4A5A73]"
          className="mx-auto max-w-[1200px] rounded-2xl bg-white shadow-[0_10px_30px_rgba(13,59,120,0.07)]"
          items={[
            ["clipboard", "Accounting & Tax", "Keep your finances on track."],
            ["chart", "Business Support", "Practical advice to help you grow."],
            ["people", "Small Business Specialists", "Expert support for NZ businesses."],
            ["leaf", "Friendly & Local", "A down-to-earth, responsive team."],
          ]}
        />
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>How we help</h2>
          <a href={`${BASE}/services`} className="font-display font-bold text-[#0E5BB5]">
            All services →
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((s) => (
            <article key={s.name} className={`${CARD} p-6`}>
              <LineIcon name={s.icon} size={36} className="text-[#0E5BB5]" />
              <h3 className="m-0 mt-3 font-display text-[20px] font-extrabold text-[#0D3B78]">{s.name}</h3>
              <p className="m-0 mt-2 text-[16px] text-[#4A5A73]">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#EEF5FC]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <h2 className={`${H2} mb-8`}>Latest resources</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <a key={a.title} href={`${BASE}/resources`} className={`${CARD} block overflow-hidden text-[#1B2B45] no-underline hover:text-[#1B2B45]`}>
                <img src={a.img} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover" />
                <div className="p-5">
                  <p className="m-0 text-[13px] font-bold tracking-wider text-[#0E5BB5] uppercase">{a.topic}</p>
                  <h3 className="m-0 mt-1 font-display text-[19px] font-extrabold text-[#0D3B78]">{a.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <TalkBand />
    </>
  );
}

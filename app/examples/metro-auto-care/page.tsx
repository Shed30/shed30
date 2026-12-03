import IconStrip from "@/components/examples/IconStrip";
import LineIcon from "@/components/examples/LineIcon";
import { BASE, IMG, services } from "./data";
import { BTN, BTN_GHOST, BookBand, H2, Hero, RedLine } from "./ui";

export default function MetroHome() {
  return (
    <>
      <Hero
        title={
          <>
            Trusted vehicle servicing and WOF checks
            <RedLine />
          </>
        }
        text="Keep your vehicle safe, reliable and road legal with our friendly, experienced team."
        img={`${IMG}/hero.webp`}
        alt="Headlight of a dark grey car with a red stripe"
      >
        <div className="flex flex-wrap gap-3">
          <a href={`${BASE}/book`} className={BTN}>
            Book a Service →
          </a>
          <a href={`${BASE}/wof`} className={BTN_GHOST}>
            Learn About WOF
          </a>
        </div>
      </Hero>

      <section className="bg-[#1C1F23] text-white">
        <IconStrip
          iconClass="text-[#E21F26]"
          labelClass="font-display text-[16px] font-bold"
          className="md:grid-cols-5"
          items={[
            ["calendar", "WOF Checks"],
            ["wrench", "Vehicle Servicing"],
            ["gear", "Repairs"],
            ["tyre", "Tyres & Brakes"],
            ["battery", "Batteries"],
          ]}
        />
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>What we look after</h2>
          <a href={`${BASE}/services`} className="font-display font-bold text-[#E21F26]">
            All services →
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <a key={s.name} href={`${BASE}/services`} className="group overflow-hidden rounded-lg bg-white text-[#15171A] no-underline shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:text-[#15171A]">
              <div className="overflow-hidden">
                <img src={s.img} alt={s.name} loading="lazy" className="block aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex items-center gap-3 p-4">
                <LineIcon name={s.icon} size={24} stroke={2} className="text-[#E21F26]" />
                <span className="font-display text-[18px] font-bold">{s.name}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#15171A] text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <img src={`${IMG}/garage.webp`} alt="Metro Auto Care workshop with cars in the service bays" loading="lazy" className="block aspect-[4/3] w-full rounded-lg object-cover" />
          <div>
            <h2 className={H2}>Honest advice. No upselling.</h2>
            <RedLine />
            <p className="mt-6 mb-0 text-[18px] leading-relaxed text-white/80">
              We explain what your car needs now, what can wait and what it will cost, before we pick up a spanner. Free
              courtesy car with every booked service.
            </p>
            <ul className="m-0 mt-6 list-none space-y-2 p-0 text-[17px]">
              {["Qualified mechanics", "12-month parts and labour warranty", "All makes and models, including hybrids"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <LineIcon name="check" size={22} className="text-[#E21F26]" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BookBand />
    </>
  );
}

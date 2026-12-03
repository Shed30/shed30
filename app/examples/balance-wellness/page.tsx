import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG, classes, services } from "./data";
import { BTN, H2, Hero } from "./ui";

export default function BalanceHome() {
  return (
    <>
      <Hero
        title={
          <>
            Balance
            <span className="mt-1 block text-[28px] md:text-[34px]">Health &amp; Wellness</span>
          </>
        }
        img={`${IMG}/hero.webp`}
        alt="A stack of smooth river stones"
      >
        <p className="m-0 font-serif text-[20px] tracking-wide">Move · Nourish · Rest · Thrive</p>
        <p className="mt-4 mb-0 max-w-[400px] text-[18px] leading-relaxed">A holistic approach to wellbeing for body, mind and everyday life.</p>
        <a href={`${BASE}/services`} className={`${BTN} mt-7`}>
          Explore Our Services →
        </a>
      </Hero>

      <IconStrip
        iconClass="rounded-full bg-[#E3E8D6] p-3 box-content text-[#3F6B3A]"
        labelClass="text-[17px] font-semibold"
        items={services.map((s) => [s.icon, s.name] as [typeof s.icon, string])}
      />

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>This week&apos;s classes</h2>
          <a href={`${BASE}/classes`} className="font-semibold text-[#3F6B3A]">
            Full timetable →
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {classes.slice(0, 3).map((c) => (
            <article key={c.name} className="overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_rgba(47,79,43,0.08)]">
              <img src={c.img} alt={c.name} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <h3 className="m-0 font-serif text-[22px] font-normal">{c.name}</h3>
                <p className="m-0 mt-1 text-[15px] text-[#5B6657]">
                  {c.when} · {c.length}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#E3E8D6]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <img src={`${IMG}/classes-hero.webp`} alt="A woman meditating by the water at sunrise" loading="lazy" className="block aspect-[4/3] w-full rounded-[40%_60%_45%_55%/55%_45%_55%_45%] object-cover" />
          <div>
            <p className="m-0 font-serif text-[28px] leading-snug italic md:text-[34px]">
              &ldquo;Small, steady changes. That&apos;s where real wellbeing lives.&rdquo;
            </p>
            <p className="mt-4 mb-0 text-[17px] text-[#5B6657]">The Balance team</p>
            <a href={`${BASE}/about`} className={`${BTN} mt-7`}>
              About Balance →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

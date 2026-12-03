import type { Metadata } from "next";
import Icon from "../Icons";
import { IMG, ORANGE, services, steps } from "../data";
import { H2, Kicker, PageHero, QuoteBand } from "../ui";

export const metadata: Metadata = { title: "Services" };

export default function RidgeviewServices() {
  return (
    <>
      <PageHero
        title="Our Services"
        text="A full range of building services, from new homes to renovations and smaller projects."
        img={`${IMG}/services-hero.webp`}
        alt="Modern cedar-clad cabin with a deck and bush views"
      />

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="grid gap-7 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:grid-cols-[0.9fr_1.1fr]"
            >
              <img src={s.img} alt={s.title} loading="lazy" className="block h-full min-h-[220px] w-full object-cover" />
              <div className="flex flex-col p-6">
                <div className="flex items-center gap-3">
                  <Icon name={s.icon} size={30} className="text-[#F26B1D]" />
                  <h2 className="m-0 text-[24px] font-extrabold">{s.title}</h2>
                </div>
                <p className="m-0 mt-3 text-[16px] leading-normal text-[#4A4F54]">{s.text}</p>
                <ul className="m-0 mt-4 list-none space-y-1.5 p-0 text-[16px]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Icon name="check" size={18} className="mt-1 shrink-0 text-[#F26B1D]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Kicker>Every job, every size</Kicker>
          <h2 className={`${H2} mb-10`}>How a job runs with us</h2>
          <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-4 border-[#1B1E21] pt-5">
                <span className="font-display text-[44px] leading-none font-extrabold" style={{ color: ORANGE }}>
                  0{i + 1}
                </span>
                <h3 className="m-0 mt-2 text-[21px] font-extrabold">{title}</h3>
                <p className="m-0 mt-2 text-[16px] leading-normal text-[#4A4F54]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <QuoteBand />
    </>
  );
}

import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG, projects, services } from "./data";
import { BTN, BTN_GHOST, H2, Hero, QuoteBand } from "./ui";

export default function GreenScapeHome() {
  return (
    <>
      <Hero
        title="Beautiful outdoor spaces that work for you"
        text="Landscape design, construction and garden care for homes and businesses."
        img={`${IMG}/hero.webp`}
        alt="Lit stone steps winding through a lush garden at dusk"
      >
        <div className="flex flex-wrap gap-3">
          <a href={`${BASE}/quote`} className={BTN}>
            Get a Quote →
          </a>
          <a href={`${BASE}/services`} className={BTN_GHOST}>
            Our Services
          </a>
        </div>
      </Hero>
      <IconStrip
        iconClass="text-[#2E6B1F]"
        labelClass="font-display text-[17px] font-bold"
        items={[
          ["leaf", "Landscape Design"],
          ["layers", "Construction & Build"],
          ["sprout", "Planting & Gardens"],
          ["wrench", "Maintenance & Care"],
        ]}
      />
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>Recent projects</h2>
          <a href={`${BASE}/projects`} className="font-display font-bold text-[#2E6B1F]">
            See all projects →
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <img src={projects[0].img} alt={projects[0].title} loading="lazy" className="block h-full min-h-[300px] w-full rounded-lg object-cover" />
          <div className="grid gap-4">
            {projects.slice(1, 3).map((p) => (
              <img key={p.title} src={p.img} alt={p.title} loading="lazy" className="block aspect-[2/1] w-full rounded-lg object-cover" />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <h2 className={`${H2} mb-8`}>What we do</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((s) => (
              <a key={s.name} href={`${BASE}/services`} className="group block overflow-hidden rounded-lg bg-[#F4F2E8] text-[#1E2A1C] no-underline hover:text-[#1E2A1C]">
                <img src={s.img} alt="" loading="lazy" className="block aspect-[16/9] w-full object-cover" />
                <div className="p-5">
                  <h3 className="m-0 font-display text-[20px] font-extrabold">{s.name}</h3>
                  <p className="m-0 mt-1 text-[16px] text-[#4C5A48]">{s.text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}

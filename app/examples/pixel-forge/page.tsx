import IconStrip from "@/components/examples/IconStrip";
import { BASE, IMG, work } from "./data";
import { BTN, BTN_GHOST, GRAD, H2, Hero } from "./ui";
import WorkCard from "./WorkCard";

export default function PixelForgeHome() {
  return (
    <>
      <Hero
        title={
          <>
            Stories Visualised. Ideas Brought <span className={GRAD}>to Life.</span>
          </>
        }
        text="Film, animation, design and digital media that connect, move and make an impact."
        img={`${IMG}/hero.webp`}
        alt="A camera operator filming at sunset"
      >
        <div className="flex flex-wrap gap-3">
          <a href={`${BASE}/work`} className={BTN}>
            See Our Work →
          </a>
          <a href={`${BASE}/services`} className={BTN_GHOST}>
            Our Services
          </a>
        </div>
      </Hero>

      <IconStrip
        iconClass="text-[#C084FC]"
        labelClass="font-display text-[16px] font-bold"
        items={[
          ["camera", "Film & Video"],
          ["layers", "Animation & Motion"],
          ["star", "Design & Branding"],
          ["image", "Web & Digital Media"],
          ["sun", "Campaigns & Content"],
        ]}
      />

      <section className="mx-auto max-w-[1200px] px-5 pt-8 pb-20 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>
            Recent <span className={GRAD}>work</span>
          </h2>
          <a href={`${BASE}/work`} className="font-display font-bold text-[#C084FC]">
            All projects →
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {work.slice(0, 3).map((w) => (
            <WorkCard key={w.title} w={w} />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_bottom,#3B1A6E_0%,#0E0B1F_70%)]">
        <div className="mx-auto max-w-[900px] px-5 py-20 text-center md:px-8">
          <h2 className={H2}>Got a story to tell?</h2>
          <p className="mx-auto mt-4 mb-0 max-w-[560px] text-[18px] text-white/80">
            From a 30-second social clip to a feature film, we&apos;ll help you work out the best way to tell it.
          </p>
          <a href={`${BASE}/contact`} className={`${BTN} mt-8`}>
            Get a Quote →
          </a>
        </div>
      </section>
    </>
  );
}

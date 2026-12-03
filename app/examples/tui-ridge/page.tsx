import { BASE, IMG, explore, stays } from "./data";
import StayCard from "./StayCard";
import { BTN, H2, Hero, IconRow, Wave } from "./ui";

export default function TuiRidgeHome() {
  return (
    <>
      <Hero
        tall
        title={
          <>
            Escape to
            <br />
            nature
          </>
        }
        text="Boutique stays in the heart of the high country."
        img={`${IMG}/hero.webp`}
        alt="Timber cabin above a lake with snow-capped mountains behind"
      >
        <a href={`${BASE}/book`} className={BTN}>
          Book Your Stay →
        </a>
      </Hero>

      <IconRow
        items={[
          ["mountain", "Scenic Location", "Mountain and lake views"],
          ["sprout", "Peace & Space", "Relax and recharge"],
          ["bird", "Wildlife & Nature", "A haven for native birds"],
          ["heart", "Thoughtful Stays", "Comfort, style and care"],
        ]}
      />

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>Our stays</h2>
          <a href={`${BASE}/stays`} className="font-semibold text-[#0F5257]">
            See all stays →
          </a>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {stays.map((s) => (
            <StayCard key={s.name} stay={s} />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img
          src={`${IMG}/explore-hero.webp`}
          alt="Two hikers looking out over a lake and mountains"
          loading="lazy"
          className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[55%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#0F3A3D_0%,#0F3A3D_46%,rgba(15,58,61,0.5)_54%,rgba(15,58,61,0)_66%)] max-md:bg-[rgba(15,58,61,0.8)]"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 py-24 text-white md:px-8 md:py-32">
          <h2 className={`${H2} max-w-[480px]`}>So much to discover on the doorstep</h2>
          <p className="mt-4 mb-0 max-w-[420px] text-[18px] leading-relaxed text-white/90">
            {explore.map((e) => e.title).join(", ")}. We&apos;ll point you to our favourites.
          </p>
          <a href={`${BASE}/explore`} className="mt-8 inline-block rounded-md bg-white px-6 py-3 font-semibold text-[#0F3A3D] no-underline hover:bg-[#F1EDE3] hover:text-[#0F3A3D]">
            Explore the region →
          </a>
        </div>
        <Wave />
      </section>

      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pt-6 pb-20 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <img src={`${IMG}/tui.webp`} alt="A tūī perched on red flax flowers" loading="lazy" className="block aspect-[4/5] w-full rounded-lg object-cover" />
        <div>
          <p className="m-0 font-serif text-[30px] leading-snug italic md:text-[38px]">
            &ldquo;We built Tui Ridge as a place to slow down, breathe deeply and enjoy the high country the way we
            do.&rdquo;
          </p>
          <p className="m-0 mt-5 text-[17px] text-[#5C6767]">Your hosts, the Tui Ridge family</p>
          <a href={`${BASE}/about`} className="mt-6 inline-block font-semibold text-[#0F5257]">
            Read our story →
          </a>
        </div>
      </section>
    </>
  );
}

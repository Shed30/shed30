import Icon from "./Icons";
import { BASE, IMG, ORANGE, projects, reviews, services, steps } from "./data";
import { H2, Kicker, QuoteBand } from "./ui";

// Home page of the Ridgeview Builders sample site.

export default function RidgeviewHome() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1B1E21] text-white">
        <img
          src={`${IMG}/home-hero.webp`}
          alt="Timber framing of a new house against a blue sky"
          className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[60%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#1B1E21_0%,#1B1E21_40%,rgba(27,30,33,0.6)_58%,rgba(27,30,33,0)_100%)] max-md:bg-[rgba(27,30,33,0.7)]"
        />
        <div aria-hidden="true" className="absolute -right-10 bottom-0 hidden h-28 w-60 -skew-x-[35deg] bg-[#F26B1D] md:block" />
        <div className="relative mx-auto max-w-[1200px] px-5 pt-16 pb-20 md:px-8 md:pt-24 md:pb-28">
          <h1 className="m-0 font-display text-[54px] leading-[0.95] font-extrabold tracking-tight uppercase sm:text-[72px] lg:text-[86px]">
            Build
            <br />
            Renovate
            <br />
            Extend
          </h1>
          <p className="mt-6 mb-0 max-w-[440px] text-[20px] leading-snug text-white/90">
            Quality construction for homes and businesses across the Bay.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${BASE}/quote`}
              className="rounded-md bg-[#F26B1D] px-7 py-3.5 text-[17px] font-bold text-white no-underline hover:bg-[#D95A10] hover:text-white"
            >
              Get a quote →
            </a>
            <a
              href={`${BASE}/projects`}
              className="rounded-md border-2 border-white/50 px-7 py-3 text-[17px] font-bold text-white no-underline hover:border-white hover:text-white"
            >
              See our projects
            </a>
          </div>
        </div>
      </section>

      {/* Service icons */}
      <section aria-label="Our services" className="bg-white">
        <ul className="mx-auto m-0 grid max-w-[1200px] list-none grid-cols-2 p-0 md:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug} className="border-[#ECE8E0] max-md:odd:border-r max-md:[&:nth-child(-n+2)]:border-b md:border-r md:last:border-r-0">
              <a
                href={`${BASE}/services#${s.slug}`}
                className="group flex flex-col items-center gap-3 px-4 py-8 text-center text-[#1B1E21] no-underline hover:text-[#1B1E21]"
              >
                <Icon name={s.icon} size={44} className="transition-colors group-hover:text-[#F26B1D]" />
                <span className="text-[18px] font-bold">{s.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker>Recent work</Kicker>
            <h2 className={H2}>Homes we&apos;re proud of</h2>
          </div>
          <a href={`${BASE}/projects`} className="text-[17px] font-bold no-underline" style={{ color: ORANGE }}>
            View all projects →
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
              <div className="overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="block aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                <p className="m-0 text-[13px] font-bold tracking-[0.14em] uppercase" style={{ color: ORANGE }}>
                  {p.type} · {p.place}
                </p>
                <h3 className="m-0 mt-1 text-[21px] font-extrabold">{p.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#1B1E21] py-20 text-white">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Kicker>How we work</Kicker>
          <h2 className={`${H2} mb-12`}>Four steps. No surprises.</h2>
          <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-4 border-[#F26B1D] pt-5">
                <span className="font-display text-[46px] leading-none font-extrabold text-white/25">0{i + 1}</span>
                <h3 className="m-0 mt-2 text-[22px] font-extrabold">{title}</h3>
                <p className="m-0 mt-2 text-[16px] leading-normal text-white/70">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <Kicker>
          What clients say <span className="tracking-normal text-[#8A8F94] normal-case">(sample reviews)</span>
        </Kicker>
        <h2 className={`${H2} mb-10`}>Word of mouth, written down</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map(([quote, name, place]) => (
            <figure key={name} className="m-0 flex flex-col rounded-lg bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <div aria-label="5 out of 5 stars" role="img" className="text-[20px] tracking-[3px]" style={{ color: ORANGE }}>
                ★★★★★
              </div>
              <blockquote className="m-0 mt-3 flex-1 text-[17px] leading-relaxed">{quote}</blockquote>
              <figcaption className="mt-5 text-[15px] font-bold">
                {name} <span className="font-normal text-[#6B7075]">· {place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <QuoteBand />
    </>
  );
}

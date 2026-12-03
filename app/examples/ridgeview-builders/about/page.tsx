import type { Metadata } from "next";
import Icon from "../Icons";
import { BASE, IMG, ORANGE } from "../data";
import { H2, Kicker, PageHero } from "../ui";

export const metadata: Metadata = { title: "About" };

const values: { icon: "team" | "shield" | "leaf"; title: string; text: string }[] = [
  { icon: "team", title: "Experienced Team", text: "Skilled, trusted and down-to-earth builders who turn up when they say." },
  { icon: "shield", title: "Quality Work", text: "Built to last, with attention to detail and a 10-year guarantee." },
  { icon: "leaf", title: "Local & Reliable", text: "Local suppliers and apprentices, so your money stays in the Bay." },
];

export default function RidgeviewAbout() {
  return (
    <>
      <PageHero
        title="About Ridgeview Builders"
        text="A local, family-run building company with a passion for quality workmanship, clear communication and great results."
        img={`${IMG}/team.webp`}
        alt="Two Ridgeview builders smiling in front of a timber frame"
        narrow
      />

      <section className="bg-white">
        <ul className="mx-auto m-0 grid max-w-[1200px] list-none gap-10 p-0 px-5 py-14 md:grid-cols-3 md:px-8">
          {values.map((v) => (
            <li key={v.title} className="text-center">
              <Icon name={v.icon} size={48} className="mx-auto text-[#F26B1D]" />
              <h2 className="m-0 mt-3 text-[22px] font-extrabold">{v.title}</h2>
              <p className="m-0 mt-2 text-[16px] text-[#4A4F54]">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2">
        <div>
          <Kicker>Our story</Kicker>
          <h2 className={H2}>Started with one ute and one apprentice</h2>
          <p className="mt-5 mb-0 text-[18px] leading-relaxed text-[#4A4F54]">
            Ridgeview started 25 years ago with a single ute, a set of tools and one apprentice. Today we&apos;re a team
            of 18, but we still run every job the same way: turn up when we say, keep you in the loop, and leave the
            site cleaner than we found it.
          </p>
          <p className="mt-4 mb-0 text-[18px] leading-relaxed text-[#4A4F54]">
            We train our own apprentices, buy from local suppliers and work on homes we drive past every day. That keeps
            us honest.
          </p>
        </div>
        <dl className="m-0 grid grid-cols-2 gap-5">
          {[
            ["25+", "years building"],
            ["18", "people on the team"],
            ["340+", "homes built"],
            ["6", "apprentices trained"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-lg bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <dt className="sr-only">{l}</dt>
              <dd className="m-0 font-display text-[44px] leading-none font-extrabold" style={{ color: ORANGE }}>
                {n}
              </dd>
              <dd className="m-0 mt-2 text-[15px] font-bold text-[#4A4F54]">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid md:grid-cols-[1.1fr_1fr]">
        <img src={`${IMG}/landscape.webp`} alt="Green hills rolling down to the coast" loading="lazy" className="block h-full min-h-[240px] w-full object-cover" />
        <div className="flex flex-col justify-center bg-[#F26B1D] px-8 py-12 md:px-14">
          <p className="m-0 font-serif text-[30px] leading-snug text-white italic md:text-[36px]">
            &ldquo;We build homes and spaces that work for real life.&rdquo;
          </p>
          <a
            href={`${BASE}/quote`}
            className="mt-7 self-start rounded-md bg-[#1B1E21] px-6 py-3 text-[16px] font-bold text-white no-underline hover:bg-black hover:text-white"
          >
            Talk to us about your project →
          </a>
        </div>
      </section>
    </>
  );
}

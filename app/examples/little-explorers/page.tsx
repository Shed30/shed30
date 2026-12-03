import LineIcon from "@/components/examples/LineIcon";
import { BASE, BLOB, IMG, programmes } from "./data";
import { BTN, FeatureRow, H2, Hero } from "./ui";

export default function LittleExplorersHome() {
  return (
    <>
      <Hero
        title={
          <>
            <span className="text-[#F7931E]">Play</span>
            <br />
            <span className="text-[#F2B705]">Learn</span>
            <br />
            <span className="text-[#6FAF2B]">Grow</span>
          </>
        }
        text="A safe, nurturing space for curious, confident little explorers."
        img={`${IMG}/hero.webp`}
        alt="A laughing child holding up muddy hands"
      >
        <a href={`${BASE}/enrol`} className={BTN}>
          Enrol Today →
        </a>
      </Hero>

      <FeatureRow
        items={[
          ["leaf", "Nature Play"],
          ["heart", "Caring Teachers"],
          ["star", "Early Learning"],
          ["people", "Whānau Welcome"],
        ]}
      />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 text-center">
          <h2 className={H2}>A place to grow at every age</h2>
          <p className="mx-auto mt-3 mb-0 max-w-[560px] text-[18px] text-[#3A4870]">Play-based programmes from babies to big school.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map((p) => (
            <a
              key={p.name}
              href={`${BASE}/programmes`}
              className="flex flex-col items-center rounded-[28px] px-5 py-8 text-center text-[#1C2C5B] no-underline transition-transform hover:-translate-y-1 hover:text-[#1C2C5B]"
              style={{ background: p.bg }}
            >
              <LineIcon name={p.icon} size={48} stroke={1.7} />
              <h3 className="m-0 mt-3 font-round text-[23px] font-semibold">{p.name}</h3>
              <p className="m-0 text-[15px]">({p.ages})</p>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#DDF3EE]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <img
            src={`${IMG}/centre-hero.webp`}
            alt="Outdoor play area with a deck, shade sail and gardens"
            loading="lazy"
            className={`block aspect-[4/3] w-full object-cover ${BLOB.b}`}
          />
          <div>
            <h2 className={H2}>Come and see our centre</h2>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed text-[#3A4870]">
              Big gardens, a mud kitchen, cosy reading corners and teachers who love what they do. The best way to know if
              we&apos;re right for your family is to visit.
            </p>
            <a href={`${BASE}/our-centre`} className={`${BTN} mt-7`}>
              Take a look →
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-5 py-20 text-center md:px-8">
        <LineIcon name="heart" size={40} className="mx-auto text-[#F49AC2]" />
        <p className="m-0 mt-4 font-round text-[26px] leading-snug font-medium md:text-[32px]">
          &ldquo;Our daughter runs in every morning. The teachers know her, and they know us too.&rdquo;
        </p>
        <p className="m-0 mt-4 text-[16px] text-[#3A4870]">Parent of a preschooler (sample review)</p>
      </section>
    </>
  );
}

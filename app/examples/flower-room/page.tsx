import { BASE, IMG, events, products } from "./data";
import { BTN, H2, Hero, IconRow } from "./ui";

export default function FlowerRoomHome() {
  return (
    <>
      <Hero
        big
        title={
          <>
            Fresh blooms
            <br />
            for life&apos;s
            <br />
            special moments
          </>
        }
        text="Locally sourced flowers, thoughtful designs and a love of all things floral."
        img={`${IMG}/hero.webp`}
        alt="Protea, dahlias and wildflowers in a glass vase"
      >
        <a href={`${BASE}/shop`} className={BTN}>
          Order Flowers →
        </a>
      </Hero>

      <IconRow
        items={[
          ["flower", "Everyday Flowers"],
          ["rings", "Weddings & Events"],
          ["gift", "Gift Bouquets"],
          ["van", "Same-Day Delivery"],
        ]}
      />

      {/* Featured */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="m-0 font-script text-[30px] text-[#8B4A56]">this week&apos;s favourites</p>
            <h2 className={H2}>Fresh from the bench</h2>
          </div>
          <a href={`${BASE}/shop`} className="font-semibold text-[#8B4A56]">
            Shop all flowers →
          </a>
        </div>
        <div className="grid gap-7 sm:grid-cols-3">
          {products.slice(0, 3).map((p) => (
            <a key={p.name} href={`${BASE}/shop`} className="group block text-[#3A2A2C] no-underline hover:text-[#3A2A2C]">
              <div className="overflow-hidden rounded-lg">
                <img src={p.img} alt={p.name} loading="lazy" className="block aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="m-0 mt-4 font-serif text-[22px] font-normal">{p.name}</h3>
              <p className="m-0 mt-1 text-[#8B4A56]">${p.price}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Weddings teaser */}
      <section className="grid bg-[#F6ECE6] md:grid-cols-2">
        <img src={`${IMG}/weddings.webp`} alt="Bride holding a bouquet of white and blush roses" loading="lazy" className="block h-full min-h-[340px] w-full object-cover" />
        <div className="flex flex-col justify-center px-6 py-14 md:px-16">
          <p className="m-0 font-script text-[30px] text-[#8B4A56]">your day, your flowers</p>
          <h2 className={H2}>Wedding flowers</h2>
          <p className="mt-4 mb-0 max-w-[440px] text-[18px] leading-relaxed">
            From the bridal bouquet to the reception tables, we design flowers around you, your colours and your venue.
          </p>
          <a href={`${BASE}/weddings`} className={`${BTN} mt-7 self-start`}>
            Plan your wedding flowers →
          </a>
        </div>
      </section>

      {/* Events */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="mb-10 text-center">
          <p className="m-0 font-script text-[30px] text-[#8B4A56]">flowers for every occasion</p>
          <h2 className={H2}>Events & celebrations</h2>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {events.map((e) => (
            <a key={e.title} href={`${BASE}/events`} className="group block rounded-lg bg-white p-3 text-[#3A2A2C] no-underline shadow-[0_8px_24px_rgba(94,47,57,0.08)] hover:text-[#3A2A2C]">
              <div className="overflow-hidden rounded-md">
                <img src={e.img} alt={e.title} loading="lazy" className="block aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="m-0 mt-4 px-2 pb-2 text-center font-serif text-[21px] font-normal">{e.title}</h3>
            </a>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#5E2F39] text-[#FBF7F3]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.2fr] md:px-8">
          <img src={`${IMG}/shopfront.webp`} alt="The Flower Room shopfront with flowers at the door" loading="lazy" className="block aspect-[5/6] w-full rounded-lg object-cover" />
          <div>
            <p className="m-0 font-serif text-[30px] leading-snug italic md:text-[36px]">
              &ldquo;We started with a simple idea: to share a love of flowers and bring a little more beauty into everyday life.&rdquo;
            </p>
            <p className="m-0 mt-5 font-script text-[34px]">The Flower Room Team</p>
            <a href={`${BASE}/about`} className="mt-6 inline-block font-semibold text-[#F3C9CF] hover:text-white">
              Read our story →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

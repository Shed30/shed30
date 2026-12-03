import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { IMG, workshops } from "../data";
import { FORM, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Workshops" };

export default function MakersWorkshops() {
  return (
    <>
      <Hero
        title="Creative Workshops"
        text="Hands-on, small group workshops to learn, create and be inspired."
        img={`${IMG}/workshop-hero.webp`}
        alt="Hands shaping clay on a pottery wheel"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {workshops.map((w) => (
            <article key={w.name} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(46,63,44,0.08)]">
              <img src={w.img} alt={w.name} loading="lazy" className="block aspect-[4/3] w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="m-0 font-serif text-[23px] font-normal">{w.name}</h2>
                <p className="m-0 mt-2 flex-1 text-[16px] text-[#4F4838]">{w.text}</p>
                <p className="m-0 mt-3 flex items-center gap-2 text-[15px]">
                  <LineIcon name="calendar" size={18} /> {w.date}
                  <LineIcon name="clock" size={18} className="ml-3" /> {w.length}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[22px] font-semibold">${w.price}</span>
                  <a href="#book" className="rounded-md bg-[#2E5A32] px-4 py-2 text-[14px] font-semibold text-white no-underline hover:bg-[#244827] hover:text-white">
                    Book Now →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="book" className="scroll-mt-24 bg-[#EDE5D3]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="m-0 font-hand text-[30px] text-[#8F6428]">save your spot</p>
            <h2 className={H2}>Book a workshop</h2>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed">Groups are kept to eight people. Gift vouchers available.</p>
          </div>
          <SampleForm
            id="ws"
            style={FORM}
            submit="Book my place →"
            successTitle="You're on the list (sample)."
            fields={[
              { name: "workshop", label: "Workshop", type: "select", options: workshops.map((w) => `${w.name}, ${w.date}`), required: true },
              { name: "name", label: "Your name", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "places", label: "Places", type: "select", options: ["1", "2", "3", "4"], half: true },
              { name: "phone", label: "Phone", type: "tel", half: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}

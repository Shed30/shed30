import type { Metadata } from "next";
import SampleForm from "@/components/examples/SampleForm";
import { IMG, events } from "../data";
import { BTN, FORM, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Events" };

export default function FlowerRoomEvents() {
  return (
    <>
      <Hero
        big
        title={
          <>
            Events
            <br />& Occasions
          </>
        }
        text="Flowers that set the scene for celebrations, gatherings and special events."
        img={`${IMG}/events.webp`}
        alt="Long table set with pink hydrangeas, candles and string lights"
      >
        <a href="#talk" className={BTN}>
          Talk to Us →
        </a>
      </Hero>

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {events.map((e) => (
            <article key={e.title} className="overflow-hidden rounded-lg bg-white shadow-[0_8px_24px_rgba(94,47,57,0.08)]">
              <img src={e.img} alt={e.title} loading="lazy" className="block aspect-[3/2] w-full object-cover" />
              <div className="p-6">
                <h2 className="m-0 font-serif text-[23px] font-normal">{e.title}</h2>
                <p className="m-0 mt-2 text-[16px] text-[#6E5A5D]">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="talk" className="scroll-mt-24 bg-[#F6ECE6]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="m-0 font-script text-[32px] text-[#8B4A56]">planning something?</p>
            <h2 className={H2}>Tell us about your event</h2>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed">
              Office flowers every Monday, a 60th birthday or a long lunch for 80. Give us the details and we&apos;ll
              send ideas and a price.
            </p>
          </div>
          <SampleForm
            id="evt"
            style={FORM}
            submit="Send →"
            fields={[
              { name: "name", label: "Your name", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "type", label: "Type of event", type: "select", options: ["Corporate", "Birthday or anniversary", "Funeral or memorial", "Other"], half: true },
              { name: "date", label: "Date", type: "date", half: true },
              { name: "message", label: "Tell us more", type: "textarea" },
            ]}
          />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import SampleForm from "@/components/examples/SampleForm";
import { IMG } from "../data";
import { BTN, FORM, H2, Hero, IconRow } from "../ui";

export const metadata: Metadata = { title: "Weddings" };

const steps: [string, string][] = [
  ["Say hello", "Tell us your date, venue and the feel you're after."],
  ["Meet and plan", "We talk colours, flowers and budget, in the shop or at your venue."],
  ["Your proposal", "A clear plan and price for every piece, from bouquet to buttonholes."],
  ["On the day", "We deliver, set up and pack down, so you don't have to think about it."],
];

export default function FlowerRoomWeddings() {
  return (
    <>
      <Hero
        big
        title={
          <>
            Wedding
            <br />
            Flowers
          </>
        }
        text="Custom floral design for your special day."
        img={`${IMG}/weddings.webp`}
        alt="Bride holding a bouquet of white and blush roses"
      >
        <a href="#enquire" className={BTN}>
          Enquire Now →
        </a>
      </Hero>

      <IconRow
        items={[
          ["diamond", "Bridal Bouquets"],
          ["bouquet", "Ceremony Flowers"],
          ["table", "Reception Styling"],
          ["sprout", "Personalised Service"],
        ]}
      />

      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
        <h2 className={`${H2} mb-10 text-center`}>How we work together</h2>
        <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#8B4A56] font-serif text-[24px] text-[#8B4A56] italic">
                {i + 1}
              </span>
              <h3 className="m-0 mt-4 font-serif text-[21px] font-normal">{t}</h3>
              <p className="m-0 mt-2 text-[16px] text-[#6E5A5D]">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="enquire" className="scroll-mt-24 bg-[#F6ECE6]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="m-0 font-script text-[32px] text-[#8B4A56]">let&apos;s talk flowers</p>
            <h2 className={H2}>Wedding enquiry</h2>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed">
              We take a limited number of weddings each season so every couple gets our full attention. Tell us a little
              about your day and we&apos;ll be in touch within two working days.
            </p>
          </div>
          <SampleForm
            id="wed"
            style={FORM}
            submit="Send enquiry →"
            successTitle="Thank you, we can't wait to hear more."
            fields={[
              { name: "name", label: "Your names", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "date", label: "Wedding date", type: "date", half: true },
              { name: "guests", label: "Number of guests", type: "select", options: ["Under 50", "50 to 100", "100 to 150", "Over 150"], half: true },
              { name: "venue", label: "Venue" },
              { name: "message", label: "Colours, flowers or ideas you love", type: "textarea" },
            ]}
          />
        </div>
      </section>
    </>
  );
}

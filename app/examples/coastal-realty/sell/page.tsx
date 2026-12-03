import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import SampleForm from "@/components/examples/SampleForm";
import { IMG } from "../data";
import { FORM, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Sell with Confidence" };

export default function CoastalSell() {
  return (
    <>
      <Hero
        title="Sell with Confidence"
        text="Get the best result for your property with a local team who know the market."
        img={`${IMG}/sell.webp`}
        alt="A timber deck looking out to the sea"
      >
        <a href="#appraisal" className="inline-block rounded-md bg-[#0F5E6A] px-6 py-3 font-semibold text-white no-underline hover:bg-[#0B4A53] hover:text-white">
          Request an Appraisal →
        </a>
      </Hero>
      <section className="bg-white">
        <IconStrip
          iconClass="text-[#0F5E6A]"
          labelClass="text-[16px] font-semibold"
          items={[
            ["chart", "Expert Market Advice"],
            ["sun", "Targeted Marketing"],
            ["camera", "Professional Photography"],
            ["handshake", "Skilled Negotiation"],
            ["check", "Proven Results"],
          ]}
        />
      </section>
      <section id="appraisal" className="scroll-mt-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className={H2}>Free appraisal</h2>
            <p className="mt-4 mb-0 text-[18px] leading-relaxed text-[#3E4F5C]">
              Tell us about your property and one of our team will be in touch to arrange a visit. No pressure, no
              obligation.
            </p>
          </div>
          <SampleForm
            id="appraisal-form"
            style={FORM}
            submit="Request an Appraisal →"
            fields={[
              { name: "name", label: "Your name", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "address", label: "Property address", required: true },
              { name: "when", label: "Thinking of selling", type: "select", options: ["As soon as possible", "In the next 3 months", "Later this year", "Just curious"] },
            ]}
          />
        </div>
      </section>
    </>
  );
}

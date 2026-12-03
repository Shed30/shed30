import type { Metadata } from "next";
import SampleForm from "@/components/examples/SampleForm";
import { IMG, services } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Get a Quote" };

export default function GreenScapeQuote() {
  return (
    <section className="grid md:grid-cols-[0.9fr_1.1fr]">
      <img src={`${IMG}/quote.webp`} alt="A garden deck with an outdoor sofa among ferns" className="block h-full min-h-[320px] w-full object-cover" />
      <div className="px-5 py-14 md:px-12 md:py-20">
        <h1 className="m-0 font-display text-[42px] font-extrabold tracking-tight md:text-[54px]">Get a Quote</h1>
        <p className="mt-3 mb-8 max-w-[480px] text-[18px]">Tell us about your project and we&apos;ll get back to you with a no-obligation quote.</p>
        <SampleForm
          id="gs"
          style={FORM}
          submit="Request a Quote →"
          fields={[
            { name: "name", label: "Your name", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", half: true },
            { name: "suburb", label: "Suburb", half: true },
            { name: "type", label: "Project type", type: "select", options: services.map((s) => s.name), placeholder: "Select a service", required: true },
            { name: "budget", label: "Rough budget", type: "select", options: ["Under $5k", "$5k to $20k", "$20k to $50k", "Over $50k", "Not sure yet"] },
            { name: "message", label: "Tell us about your project", type: "textarea", required: true },
          ]}
        />
      </div>
    </section>
  );
}

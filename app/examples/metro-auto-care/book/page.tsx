import type { Metadata } from "next";
import SampleForm from "@/components/examples/SampleForm";
import { IMG, SERVICE_TYPES } from "../data";
import { FORM, Hero } from "../ui";

export const metadata: Metadata = { title: "Book a Service" };

export default function MetroBook() {
  return (
    <>
      <Hero
        title="Book a Service"
        text="Choose a service, pick a time that suits you, and we'll take care of the rest."
        img={`${IMG}/calendar.webp`}
        alt="A calendar with a date ticked in red"
      />
      <section className="bg-[#15171A] pb-20">
        <div className="mx-auto max-w-[900px] px-5 md:px-8">
          <SampleForm
            id="book"
            style={FORM}
            submit="Book Now →"
            successTitle="You're booked in (sample)."
            fields={[
              { name: "service", label: "Service type", type: "select", options: SERVICE_TYPES, required: true, half: true },
              { name: "name", label: "Your name", required: true, half: true },
              { name: "date", label: "Preferred date", type: "date", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "time", label: "Preferred time", type: "select", options: ["Drop off 7:30am", "Drop off 9am", "Wait while we work", "Afternoon"], required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "rego", label: "Rego (number plate)", half: true },
              { name: "car", label: "Make and model", half: true },
              { name: "notes", label: "Anything we should know?", type: "textarea" },
            ]}
          />
        </div>
      </section>
    </>
  );
}

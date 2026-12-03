import type { Metadata } from "next";
import SampleForm from "@/components/examples/SampleForm";
import { IMG } from "../data";
import { FORM, H2, Hero } from "../ui";

export const metadata: Metadata = { title: "Enrol" };

const steps: [string, string, string][] = [
  ["Get in Touch", "Tell us a little about your whānau.", "#F7931E"],
  ["Visit the Centre", "Come and see our spaces and meet the team.", "#3BA7E0"],
  ["Complete an Enrolment", "We'll guide you through the process.", "#8CC63F"],
];

export default function LittleExplorersEnrol() {
  return (
    <>
      <Hero
        title="Enrol at Little Explorers"
        text="We'd love to welcome your child to our centre. Here's how to get started."
        img={`${IMG}/enrol.webp`}
        alt="A smiling boy in a sun hat"
      >
        <ol className="m-0 list-none space-y-4 p-0">
          {steps.map(([t, d, c], i) => (
            <li key={t} className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-round text-[20px] font-semibold text-white" style={{ background: c }}>
                {i + 1}
              </span>
              <span>
                <span className="block font-round text-[19px] font-semibold">{t}</span>
                <span className="text-[16px] text-[#3A4870]">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </Hero>
      <section id="start" className="bg-[#DDF3EE]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className={H2}>Start your enrolment</h2>
            <p className="mt-3 mb-0 text-[18px] leading-relaxed text-[#3A4870]">
              Fill this in and we&apos;ll call you to arrange a visit. There&apos;s no cost and no commitment.
            </p>
          </div>
          <SampleForm
            id="enrol"
            style={FORM}
            submit="Start Enrolment →"
            successTitle="Thanks, we'll be in touch soon."
            fields={[
              { name: "name", label: "Your name", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", half: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "child", label: "Child's first name", half: true },
              { name: "dob", label: "Child's date of birth", type: "date", half: true },
              { name: "days", label: "Days you're looking for", type: "select", options: ["2 days", "3 days", "4 days", "Full week", "Not sure yet"] },
              { name: "message", label: "Anything we should know?", type: "textarea" },
            ]}
          />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT, IMG } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function CoastalContact() {
  const rows: [LineIconName, React.ReactNode][] = [
    ["phone", CONTACT.phone],
    ["mail", CONTACT.email],
    [
      "pin",
      <>
        {CONTACT.address[0]}
        <br />
        {CONTACT.address[1]}
      </>,
    ],
    [
      "clock",
      <>
        {CONTACT.hours[0]}
        <br />
        {CONTACT.hours[1]}
      </>,
    ],
  ];
  return (
    <section className="relative overflow-hidden">
      <img src={`${IMG}/coast.webp`} alt="A boardwalk through dune grasses beside the sea" className="absolute inset-x-0 bottom-0 h-[34%] w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#F7F6F2_0%,#F7F6F2_58%,rgba(247,246,242,0)_85%)]" />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 pt-16 pb-44 md:px-8 md:pt-24 md:pb-56 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-serif text-[46px] font-normal md:text-[60px]">Get in Touch</h1>
          <p className="mt-4 mb-0 max-w-[440px] text-[18px] leading-relaxed text-[#3E4F5C]">
            Have a question, want to book an appraisal or chat about your property goals? We&apos;d love to hear from you.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            {rows.map(([icon, t]) => (
              <li key={icon} className="flex items-start gap-4">
                <LineIcon name={icon} size={24} className="mt-0.5 shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <SampleForm
          id="cr"
          style={FORM}
          submit="Send Message →"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "message", label: "How can we help?", type: "textarea", required: true },
          ]}
        />
      </div>
    </section>
  );
}

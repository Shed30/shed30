import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT, IMG } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function HarbourPointContact() {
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
    ["clock", CONTACT.hours],
  ];
  return (
    <section className="relative overflow-hidden bg-[#EEF5FC]">
      <img src={`${IMG}/marina.webp`} alt="A marina full of yachts with flax in the foreground" className="absolute inset-x-0 bottom-0 h-[30%] w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#EEF5FC_0%,#EEF5FC_62%,rgba(238,245,252,0)_85%)]" />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 pt-16 pb-44 md:px-8 md:pt-24 md:pb-56 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-display text-[42px] font-extrabold tracking-tight text-[#0D3B78] md:text-[56px]">Get in Touch</h1>
          <p className="mt-4 mb-0 max-w-[440px] text-[18px] leading-relaxed text-[#4A5A73]">
            Have a question, need a quote, or want to discuss your accounting needs? We&apos;d love to hear from you.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-start gap-4">
                <LineIcon name={icon} size={24} className="mt-0.5 shrink-0 text-[#0D3B78]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <SampleForm
          id="hp"
          style={FORM}
          submit="Send Message →"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "business", label: "Business name" },
            { name: "message", label: "Message", type: "textarea", required: true },
          ]}
        />
      </div>
    </section>
  );
}

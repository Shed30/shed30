import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT, IMG, services } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function BalanceContact() {
  const rows: [LineIconName, React.ReactNode][] = [
    ["phone", CONTACT.phone],
    ["mail", CONTACT.email],
    ["pin", CONTACT.address.join(", ")],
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
      <img src={`${IMG}/plant.webp`} alt="" aria-hidden="true" className="absolute top-0 right-0 hidden h-[60%] w-[45%] object-cover opacity-90 lg:block" />
      <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#F5F2EA_0%,#F5F2EA_55%,rgba(245,242,234,0)_75%)] lg:block" />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-serif text-[46px] font-normal md:text-[60px]">Get in Touch</h1>
          <p className="mt-4 mb-0 max-w-[440px] text-[18px] leading-relaxed">
            Have a question, want to book a session or class, or just want to know more? We&apos;d love to hear from you.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-start gap-4">
                <LineIcon name={icon} size={24} className="mt-0.5 shrink-0 text-[#3F6B3A]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div id="book" className="scroll-mt-28 lg:mt-24">
          <p className="m-0 mb-3 flex items-center gap-2 font-serif text-[26px]">
            <LineIcon name="calendar" size={28} className="text-[#3F6B3A]" /> Book a Session
          </p>
          <SampleForm
            id="bal"
            style={FORM}
            submit="Book Now →"
            successTitle="Request received (sample)."
            fields={[
              { name: "service", label: "Service", type: "select", options: [...services.map((s) => s.name), "A class"], placeholder: "Select a service", required: true },
              { name: "date", label: "Preferred date", type: "date", half: true, required: true },
              { name: "time", label: "Preferred time", type: "select", options: ["Morning", "Lunchtime", "Afternoon", "Evening"], half: true },
              { name: "name", label: "Your name", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

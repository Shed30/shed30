import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT, IMG } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function MakersContact() {
  const rows: [LineIconName, React.ReactNode][] = [
    ["phone", CONTACT.phone],
    ["mail", CONTACT.email],
    ["pin", CONTACT.address.join(", ")],
    [
      "clock",
      <>
        {CONTACT.hours.map((h) => (
          <span key={h} className="block">
            {h}
          </span>
        ))}
      </>,
    ],
  ];
  return (
    <section className="relative overflow-hidden">
      <img src={`${IMG}/plant.webp`} alt="" aria-hidden="true" className="absolute top-0 right-0 hidden h-64 w-[40%] object-cover opacity-80 lg:block" />
      <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#F6F1E6_0%,#F6F1E6_58%,rgba(246,241,230,0)_80%)] lg:block" />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-serif text-[46px] font-normal md:text-[58px]">Get in Touch</h1>
          <p className="mt-4 mb-0 max-w-[440px] text-[18px] leading-relaxed">
            Have a question, want to book a workshop, or interested in stocking your work with us? We&apos;d love to hear
            from you.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-start gap-4">
                <LineIcon name={icon} size={24} className="mt-0.5 shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-4 text-[#2E5A32]">
            <LineIcon name="instagram" size={28} />
            <LineIcon name="facebook" size={28} />
            <LineIcon name="pinterest" size={28} />
          </div>
        </div>
        <div className="lg:mt-20">
          <SampleForm
            id="ms"
            style={FORM}
            submit="Send Message →"
            fields={[
              { name: "name", label: "Your name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "message", label: "Message", type: "textarea", required: true },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

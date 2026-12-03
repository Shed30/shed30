import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT, IMG } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function TuiRidgeContact() {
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
    ["clock", "We're usually back to you within 24 hours."],
  ];

  return (
    <section className="relative overflow-hidden">
      <img src={`${IMG}/mountains.webp`} alt="Golden tussock and snow-capped mountains" className="absolute inset-x-0 bottom-0 h-[42%] w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#FAF8F3_0%,#FAF8F3_55%,rgba(250,248,243,0.2)_80%,rgba(250,248,243,0)_100%)]" />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 pt-16 pb-48 md:px-8 md:pt-24 md:pb-64 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-serif text-[46px] font-normal md:text-[62px]">Get in Touch</h1>
          <p className="mt-4 mb-0 max-w-[460px] text-[18px] leading-relaxed">
            We&apos;d love to hear from you. Whether you&apos;re ready to book, have a question or want tips on what to
            see and do, get in touch.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-start gap-4">
                <LineIcon name={icon} size={24} className="mt-0.5 shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <SampleForm
          id="tr-contact"
          style={FORM}
          submit="Send Message →"
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "message", label: "Message", type: "textarea", required: true },
          ]}
        />
      </div>
    </section>
  );
}

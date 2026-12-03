import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT } from "../data";
import { Blobs, FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function LittleExplorersContact() {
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
    <section className="relative overflow-hidden">
      <Blobs />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-round text-[46px] font-semibold md:text-[60px]">Get in Touch</h1>
          <p className="mt-4 mb-0 max-w-[440px] text-[19px] leading-relaxed text-[#3A4870]">
            Have a question, want to visit or like to know more about enrolment? We&apos;d love to hear from you.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[18px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-start gap-4">
                <LineIcon name={icon} size={26} className="mt-0.5 shrink-0 text-[#0F6E6A]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <SampleForm
          id="le-contact"
          style={FORM}
          submit="Send Message →"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "message", label: "Message", type: "textarea", required: true },
          ]}
        />
      </div>
    </section>
  );
}

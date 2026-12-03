import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import SampleForm from "@/components/examples/SampleForm";
import { CONTACT, IMG } from "../data";
import { FORM } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function FlowerRoomContact() {
  const rows: [LineIconName, React.ReactNode][] = [
    ["phone", CONTACT.phone],
    ["mail", CONTACT.email],
    ["pin", CONTACT.address],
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
    <section className="relative overflow-hidden bg-[#F6ECE6]">
      <img
        src={`${IMG}/protea.webp`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden w-[420px] opacity-90 lg:block"
      />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-serif text-[44px] leading-tight font-normal md:text-[56px]">Get in Touch</h1>
          <p className="mt-4 mb-0 max-w-[460px] text-[18px] leading-relaxed">
            We&apos;d love to hear from you. Whether it&apos;s a flower order, a wedding enquiry or an event, get in
            touch and we&apos;ll be happy to help.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-start gap-4">
                <LineIcon name={icon} size={24} className="mt-0.5 shrink-0 text-[#8B4A56]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center gap-4">
            <span className="font-semibold">Follow us</span>
            <LineIcon name="instagram" size={26} className="text-[#8B4A56]" />
            <LineIcon name="facebook" size={26} className="text-[#8B4A56]" />
          </div>
        </div>
        <div className="lg:mt-24">
          <SampleForm
            id="contact"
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

import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import { BASE, CONTACT, IMG } from "../data";
import { BTN, Hero } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function MetroContact() {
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
    <Hero
      title="Get in Touch"
      text="Have a question, need a WOF, or want to book a service? We're here to help."
      img={`${IMG}/garage.webp`}
      alt="Metro Auto Care workshop with cars in the service bays"
    >
      <ul className="m-0 list-none space-y-4 p-0 text-[18px] text-white">
        {rows.map(([icon, text]) => (
          <li key={icon} className="flex items-start gap-4">
            <LineIcon name={icon} size={24} stroke={2} className="mt-0.5 shrink-0 text-[#E21F26]" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
      <a href={`${BASE}/book`} className={`${BTN} mt-8`}>
        Book a Service →
      </a>
      <p className="m-0 mt-10 font-display text-[19px] font-bold text-white/90">Keeping New Zealand moving.</p>
    </Hero>
  );
}

import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import { BASE, CONTACT, IMG } from "../data";
import { BTN, Hero } from "../ui";

export const metadata: Metadata = { title: "Contact" };

export default function GreenScapeContact() {
  const rows: [LineIconName, React.ReactNode][] = [
    ["phone", CONTACT.phone],
    ["mail", CONTACT.email],
    ["pin", CONTACT.place],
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
    <Hero light title="Contact Us" text="Have a question, want to discuss a project, or ready for a quote? We'd love to hear from you." img={`${IMG}/contact.webp`} alt="Ferns growing around a large rock">
      <ul className="m-0 list-none space-y-4 p-0 text-[18px]">
        {rows.map(([icon, t]) => (
          <li key={icon} className="flex items-start gap-4">
            <LineIcon name={icon} size={26} className="mt-0.5 shrink-0 text-[#2E6B1F]" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-4 text-[#2E6B1F]">
        <LineIcon name="facebook" size={30} />
        <LineIcon name="instagram" size={30} />
      </div>
      <a href={`${BASE}/quote`} className={`${BTN} mt-8`}>
        Get a Quote →
      </a>
    </Hero>
  );
}

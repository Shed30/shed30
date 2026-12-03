import type { Metadata } from "next";
import Icon from "../Icons";
import { BASE, CONTACT, IMG } from "../data";

export const metadata: Metadata = { title: "Contact" };

export default function RidgeviewContact() {
  const rows: ["phone" | "mail" | "pin" | "clock", string][] = [
    ["phone", CONTACT.phone],
    ["mail", CONTACT.email],
    ["pin", CONTACT.address],
    ["clock", CONTACT.hours],
  ];

  return (
    <section className="relative overflow-hidden bg-[#1B1E21] text-white">
      <img
        src={`${IMG}/sunset.webp`}
        alt="Sunset over the harbour and hills"
        className="absolute inset-x-0 bottom-0 h-[55%] w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#1B1E21_0%,#1B1E21_45%,rgba(27,30,33,0.4)_75%,rgba(27,30,33,0.15)_100%)]" />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-12 px-5 pt-16 pb-40 md:px-8 md:pt-24 md:pb-56 lg:grid-cols-2">
        <div>
          <h1 className="m-0 font-display text-[44px] leading-none font-extrabold tracking-tight md:text-[60px]">Contact Us</h1>
          <p className="mt-5 mb-0 max-w-[460px] text-[19px] leading-relaxed text-white/85">
            We&apos;d love to hear about your project. Get in touch for a chat, a quote or some friendly advice.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[18px]">
            {rows.map(([icon, text]) => (
              <li key={icon} className="flex items-center gap-4">
                <Icon name={icon} size={26} className="shrink-0 text-[#F26B1D]" />
                {text}
              </li>
            ))}
          </ul>
          <a
            href={`${BASE}/quote`}
            className="mt-9 inline-block rounded-md bg-[#F26B1D] px-7 py-3.5 text-[17px] font-bold text-white no-underline hover:bg-[#D95A10] hover:text-white"
          >
            Request a quote →
          </a>
        </div>
        <figure className="m-0 overflow-hidden rounded-xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
          <img src={`${IMG}/map.webp`} alt="Map showing Ridgeview Builders on Harbour Road, Tauranga" className="block h-auto w-full" />
        </figure>
      </div>
    </section>
  );
}

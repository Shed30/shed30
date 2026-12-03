import type { Metadata } from "next";
import QuoteForm from "../QuoteForm";
import { CONTACT, IMG } from "../data";

export const metadata: Metadata = { title: "Get a Quote" };

export default function RidgeviewQuote() {
  return (
    <section className="relative overflow-hidden bg-[#1B1E21] text-white">
      <img
        src={`${IMG}/quote-plans.webp`}
        alt="Building plans, a tape measure and a pencil on a timber bench"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,30,33,0.95)_0%,rgba(27,30,33,0.7)_60%,rgba(27,30,33,0.5)_100%)]" />
      <div className="relative mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h1 className="m-0 font-display text-[44px] leading-none font-extrabold tracking-tight md:text-[60px]">Get a Quote</h1>
          <p className="mt-5 mb-0 text-[19px] leading-relaxed text-white/85">Thinking about a new build, renovation or extension?</p>
          <p className="mt-3 mb-0 text-[19px] leading-relaxed text-white/85">
            Tell us a bit about your project and we&apos;ll be in touch to arrange a chat. Photos and plans help a lot.
          </p>
          <ul className="m-0 mt-8 list-none space-y-4 p-0 text-[17px]">
            <li>
              <span className="block text-[13px] font-bold tracking-[0.14em] text-white/50 uppercase">Prefer to talk?</span>
              {CONTACT.phone}
            </li>
            <li>
              <span className="block text-[13px] font-bold tracking-[0.14em] text-white/50 uppercase">Office hours</span>
              {CONTACT.hours}
            </li>
          </ul>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

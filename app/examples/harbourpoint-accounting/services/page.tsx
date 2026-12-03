import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import { IMG, services } from "../data";
import { CARD, H2, Hero, TalkBand } from "../ui";

export const metadata: Metadata = { title: "Services" };

const packages: [string, string, string[]][] = [
  ["Sole Trader", "from $95 / month", ["Annual accounts and tax return", "GST returns", "Xero subscription included"]],
  ["Small Business", "from $245 / month", ["Everything in Sole Trader", "Payroll for up to 5 staff", "Quarterly check-ins"]],
  ["Growing Business", "from $490 / month", ["Everything in Small Business", "Monthly management reports", "Budgets and cashflow forecasts"]],
];

export default function HarbourPointServices() {
  return (
    <>
      <Hero
        title="Our Services"
        text="A full range of accounting and business services for individuals and small to medium businesses."
        img={`${IMG}/calculator.webp`}
        alt="A calculator and pen on a desk beside a plant"
      />
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.name} className={`${CARD} p-6`}>
              <LineIcon name={s.icon} size={38} className="text-[#0E5BB5]" />
              <h2 className="m-0 mt-3 font-display text-[20px] font-extrabold text-[#0D3B78]">{s.name}</h2>
              <p className="m-0 mt-2 text-[16px] text-[#4A5A73]">{s.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#EEF5FC]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <h2 className={`${H2} mb-2`}>Fixed monthly packages</h2>
          <p className="m-0 mb-8 text-[18px] text-[#4A5A73]">No surprise invoices. Sample prices, excluding GST.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map(([name, price, items], i) => (
              <article key={name} className={`${CARD} p-7 ${i === 1 ? "border-2 border-[#0E5BB5]" : ""}`}>
                <h3 className="m-0 font-display text-[22px] font-extrabold text-[#0D3B78]">{name}</h3>
                <p className="m-0 mt-1 font-display text-[18px] font-bold text-[#0E5BB5]">{price}</p>
                <ul className="m-0 mt-4 list-none space-y-2 p-0 text-[16px]">
                  {items.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <LineIcon name="check" size={20} className="mt-0.5 shrink-0 text-[#0E5BB5]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <TalkBand />
    </>
  );
}

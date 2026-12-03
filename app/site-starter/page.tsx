import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteStarterWizard from "@/components/site-starter/SiteStarterWizard";
import { HandNote, Pin, PencilUnderline, SectionLabel } from "@/components/Decor";
import { PRICES } from "@/lib/site-starter/pricing";

export const metadata: Metadata = {
  title: "Site Starter | Get a website quote | Shed30",
  description: `Answer a few questions, pick a design and colours, and get an instant quote for a small business website from $${PRICES.starterSite}. Built in New Zealand by Shed30.`,
  alternates: { canonical: "/site-starter" },
};

export default function SiteStarter() {
  return (
    <div className="bg-notebook relative overflow-x-clip pb-2">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-3.5 py-12 md:px-8 md:py-16">
        <section className="mb-10 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[660px]">
            <SectionLabel>Site Starter / Get a quote</SectionLabel>
            <h1 className="m-0 mt-3 text-[38px] leading-[1.1] font-extrabold text-navy md:text-[54px]">
              Start your website here.
            </h1>
            <PencilUnderline width={280} className="mt-2" />
            <p className="mt-5 mb-0 text-[19px]">
              Answer a few questions about your business, pick a design and colours, and add your logo and photos. You&apos;ll
              see your quote as you go. When you send it, I check everything and reply within two working days.
              Nothing to pay until you&apos;re happy.
            </p>
          </div>
          <div className="sheet relative max-w-[320px] rotate-[1.5deg] px-6 pt-7 pb-6">
            <Pin className="-top-3.5 left-1/2 -ml-[13px]" />
            <HandNote className="text-[24px] leading-[1.2] text-ink">
              Starter sites from ${PRICES.starterSite}. Extra pages ${PRICES.extraPage} each.
            </HandNote>
          </div>
        </section>

        <SiteStarterWizard />
      </main>
      <SiteFooter />
    </div>
  );
}

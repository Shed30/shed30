import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PrivacyText from "@/components/PrivacyText";

export const metadata: Metadata = {
  title: "Privacy statement | Shed30",
  description: "How Shed30 collects, uses and looks after the personal information you share through shed30.com.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="bg-notebook relative overflow-x-clip pb-2">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-3.5 py-12 md:px-8 md:py-16">
        <article className="sheet mx-auto max-w-[780px] px-6 pt-10 pb-12 md:px-12">
          <p className="m-0 font-mono text-[15px] text-teal-dark">Last updated 4 December 2026</p>
          <h1 className="m-0 mt-2 text-[34px] leading-tight font-extrabold text-navy md:text-[44px]">Privacy statement</h1>

          <PrivacyText />

          <p className="mt-8 mb-0">
            <a href="/" className="font-display font-bold">
              ← Back to Shed30
            </a>
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

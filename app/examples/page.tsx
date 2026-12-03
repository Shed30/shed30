import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ExampleGallery from "@/components/ExampleGallery";
import { HandNote, Pin, PencilUnderline, SectionLabel } from "@/components/Decor";

export const metadata: Metadata = {
  title: "Examples | Shed30",
  description:
    "Sample websites, apps, learning, games and tools showing what Shed30 can build for your organisation. Built to order and handed over so you can own them.",
  alternates: { canonical: "/examples" },
};

export default function Examples() {
  return (
    <div className="bg-notebook relative overflow-x-clip pb-2">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-3.5 py-12 md:px-8 md:py-16">
        {/* Intro */}
        <section className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[640px]">
            <SectionLabel>Examples / What can be built</SectionLabel>
            <h1 className="m-0 mt-3 text-[38px] leading-[1.1] font-extrabold text-navy md:text-[54px]">
              Pick something off the shelf.
            </h1>
            <PencilUnderline width={300} className="mt-2" />
            <p className="mt-5 mb-0 text-[19px]">
              These are sample builds for made-up New Zealand businesses. Each one solves a real kind of problem I see in
              workplaces and communities. Click any card to see what&apos;s in it and who it suits, or open the full sample site.
            </p>
          </div>
          <div className="sheet relative max-w-[330px] rotate-[1.5deg] px-6 pt-7 pb-6">
            <Pin className="-top-3.5 left-1/2 -ml-[13px]" />
            <HandNote className="text-[24px] leading-[1.2] text-ink">
              Seen something close to what you need? Most of these can be shaped to fit your team in a few weeks.
            </HandNote>
          </div>
        </section>

        <ExampleGallery />

        {/* Site Starter */}
        <section className="sheet mt-16 rotate-[0.3deg] px-6 py-9 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[620px]">
              <h2 className="m-0 text-[26px] leading-tight font-extrabold text-navy md:text-[32px]">
                Want a website like one of these?
              </h2>
              <p className="mt-2 mb-0">
                Use the Site Starter to pick a design and colours, add your logo and photos, and get an instant quote.
                Starter sites from $500.
              </p>
            </div>
            <a
              href="/site-starter"
              className="rounded-md bg-teal-dark px-6 py-3.5 font-display font-bold text-cream no-underline hover:text-cream"
            >
              Start your website →
            </a>
          </div>
        </section>

        {/* Closing note */}
        <section className="sheet mt-10 -rotate-[0.3deg] px-6 py-9 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[620px]">
              <h2 className="m-0 text-[26px] leading-tight font-extrabold text-navy md:text-[32px]">
                Don&apos;t see your problem here?
              </h2>
              <p className="mt-2 mb-0">
                These are a starting point, not a menu. Tell me what isn&apos;t working and we&apos;ll work out
                whether it needs a website, an app, a course, a job aid or something simpler.
              </p>
            </div>
            <a
              href="/#contact"
              className="rounded-md bg-navy px-6 py-3.5 font-display font-bold text-cream no-underline hover:text-cream"
            >
              Start a conversation →
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

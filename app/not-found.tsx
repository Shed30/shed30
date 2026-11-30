import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Page not found | Shed30",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="bg-notebook relative overflow-x-clip pb-2">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-3.5 py-16 md:px-8 md:py-24">
        <div className="sheet grid-paper mx-auto flex max-w-[680px] flex-col items-start gap-4 px-6 pt-10 pb-12 md:px-12">
          <p className="m-0 -rotate-2 font-hand text-[26px] text-muted">Fig. 404: an empty hook</p>
          <h1 className="m-0 text-[34px] leading-tight font-extrabold text-navy md:text-[44px]">
            That tool isn&apos;t on the wall.
          </h1>
          <p className="m-0">The page you were looking for has moved or never existed. Everything else is still in the shed.</p>
          <div className="mt-2 flex flex-wrap gap-4">
            <a
              href="/"
              className="rounded-md bg-navy px-6 py-[13px] font-display font-bold text-cream no-underline hover:text-cream"
            >
              Back to the shed →
            </a>
            <a href="/#contact" className="rounded-md border-[1.5px] border-teal px-[22px] py-[11px] font-display font-bold no-underline">
              Start a conversation
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

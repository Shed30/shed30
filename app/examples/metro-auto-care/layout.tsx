import type { Metadata } from "next";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "Metro Auto Care | Sample website by Shed30",
    template: "%s | Metro Auto Care (Shed30 sample)",
  },
  description: "A sample mechanic website made by Shed30. Metro Auto Care is a made-up business.",
  robots: { index: false, follow: true },
};

export default function MetroLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F3F4F5] font-body text-[#15171A]">
      <SampleBanner brand="Metro Auto Care" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        cta={["/book", "Book a Service"]}
        style={{
          header: "bg-[#15171A] border-b border-white/10",
          link: "font-display text-[15px] font-semibold text-white/80 hover:text-white",
          active: "border-[#E21F26] font-display text-[15px] font-semibold text-white",
          cta: "rounded-md bg-[#E21F26] px-5 py-2.5 font-display text-[15px] font-bold text-white hover:bg-[#C2161D] hover:text-white",
          menuButton: "rounded-md border border-white/30 bg-transparent px-4 py-1.5 font-display text-[15px] font-bold text-white",
          menu: "border-t border-white/10 bg-[#15171A] font-display font-semibold",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#0D0E10] text-white/70">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo />
            <p className="mt-3 mb-0 max-w-[280px]">Keeping New Zealand moving, one car at a time.</p>
          </div>
          <div>
            <p className="m-0 mb-2 font-display font-bold text-white">Workshop hours</p>
            {CONTACT.hours.map((h) => (
              <p key={h} className="m-0">
                {h}
              </p>
            ))}
          </div>
          <div>
            <p className="m-0 mb-2 font-display font-bold text-white">Find us</p>
            <p className="m-0">{CONTACT.address.join(", ")}</p>
            <p className="m-0">{CONTACT.phone}</p>
            <p className="m-0">{CONTACT.email}</p>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] md:px-8">
            <span>© Metro Auto Care (sample)</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

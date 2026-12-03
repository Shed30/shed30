import type { Metadata } from "next";
import LineIcon from "@/components/examples/LineIcon";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "GreenScape Landscaping | Sample website by Shed30",
    template: "%s | GreenScape Landscaping (Shed30 sample)",
  },
  description: "A sample landscaping website made by Shed30. GreenScape Landscaping is a made-up business.",
  robots: { index: false, follow: true },
};

export default function GreenScapeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F4F2E8] font-body text-[#1E2A1C]">
      <SampleBanner brand="GreenScape Landscaping" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        cta={["/quote", "Get a Quote"]}
        style={{
          header: "bg-[#12301C] border-b border-white/10",
          link: "font-display text-[15px] font-semibold text-white/80 hover:text-white",
          active: "border-[#7BBF3A] font-display text-[15px] font-semibold text-white",
          cta: "rounded-md bg-[#6BA82E] px-5 py-2.5 font-display text-[15px] font-bold text-white hover:bg-[#5A9124] hover:text-white",
          menuButton: "rounded-md border border-white/30 bg-transparent px-4 py-1.5 font-display text-[15px] font-bold text-white",
          menu: "border-t border-white/10 bg-[#12301C] font-display font-semibold",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#0C2414] text-white/75">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo />
            <p className="mt-3 mb-0 max-w-[280px]">Beautiful outdoor spaces that work for you.</p>
          </div>
          <div>
            <p className="m-0 mb-2 font-display font-bold text-white">Hours</p>
            {CONTACT.hours.map((h) => (
              <p key={h} className="m-0">
                {h}
              </p>
            ))}
          </div>
          <div>
            <p className="m-0 mb-2 font-display font-bold text-white">Contact</p>
            <p className="m-0">{CONTACT.phone}</p>
            <p className="m-0">{CONTACT.email}</p>
            <div className="mt-3 flex gap-3">
              <LineIcon name="facebook" size={24} />
              <LineIcon name="instagram" size={24} />
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] md:px-8">
            <span>© GreenScape Landscaping (sample)</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

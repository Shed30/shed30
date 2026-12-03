import type { Metadata } from "next";
import "@fontsource/playfair-display/400.css";
import LineIcon from "@/components/examples/LineIcon";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "Coastal Realty | Sample website by Shed30",
    template: "%s | Coastal Realty (Shed30 sample)",
  },
  description: "A sample real estate website made by Shed30. Coastal Realty is a made-up business and its listings are made up.",
  robots: { index: false, follow: true },
};

export default function CoastalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F7F6F2] font-body text-[#12344D]">
      <SampleBanner brand="Coastal Realty" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        cta={["/contact", "Enquire"]}
        style={{
          header: "border-b border-[#E3E6E8] bg-white/95 backdrop-blur-sm",
          link: "text-[15px] text-[#12344D] hover:text-[#0F5E6A]",
          active: "border-[#12344D] text-[15px] font-semibold text-[#12344D]",
          cta: "rounded-md bg-[#0F5E6A] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#0B4A53] hover:text-white",
          menuButton: "rounded-md border border-[#0F5E6A] bg-white px-4 py-1.5 text-[15px] text-[#0F5E6A]",
          menu: "border-t border-[#E3E6E8] bg-white",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#12344D] text-[#D5E2EA]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo light />
            <p className="mt-3 mb-0 max-w-[280px]">Local knowledge. Personal service. Outstanding results.</p>
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Office</p>
            <p className="m-0">{CONTACT.address.join(", ")}</p>
            {CONTACT.hours.map((h) => (
              <p key={h} className="m-0">
                {h}
              </p>
            ))}
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Talk to us</p>
            <p className="m-0">{CONTACT.phone}</p>
            <p className="m-0">{CONTACT.email}</p>
            <div className="mt-3 flex gap-3">
              <LineIcon name="facebook" size={24} />
              <LineIcon name="instagram" size={24} />
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] md:px-8">
            <span>© Coastal Realty (sample). Made-up business and listings.</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

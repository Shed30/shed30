import type { Metadata } from "next";
import "@fontsource/playfair-display/400.css";
import LineIcon from "@/components/examples/LineIcon";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import BasketIcon from "./Basket";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "The Maker's Shed | Sample website by Shed30",
    template: "%s | The Maker's Shed (Shed30 sample)",
  },
  description: "A sample makers' shop website made by Shed30. The Maker's Shed is a made-up business.",
  robots: { index: false, follow: true },
};

export default function MakersLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F6F1E6] font-body text-[#1F2A1F]">
      <SampleBanner brand="The Maker's Shed" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        extra={<BasketIcon />}
        style={{
          header: "border-b border-[#E3D9C4] bg-[#F6F1E6]/95 backdrop-blur-sm",
          link: "text-[15px] text-[#1F2A1F] hover:text-[#2E5A32]",
          active: "border-[#2E5A32] text-[15px] font-semibold text-[#2E5A32]",
          menuButton: "rounded-md border border-[#2E5A32] bg-transparent px-4 py-1.5 text-[15px] text-[#2E5A32]",
          menu: "border-t border-[#E3D9C4] bg-[#F6F1E6]",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#2E3F2C] text-[#E8E2D2]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo light />
            <p className="mt-3 mb-0 max-w-[280px] opacity-85">Handmade goods with a local story.</p>
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Open</p>
            {CONTACT.hours.map((h) => (
              <p key={h} className="m-0 opacity-85">
                {h}
              </p>
            ))}
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Find us</p>
            <p className="m-0 opacity-85">{CONTACT.address.join(", ")}</p>
            <p className="m-0 opacity-85">{CONTACT.email}</p>
            <div className="mt-3 flex gap-3">
              <LineIcon name="instagram" size={24} />
              <LineIcon name="facebook" size={24} />
              <LineIcon name="pinterest" size={24} />
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] opacity-75 md:px-8">
            <span>© The Maker&apos;s Shed (sample)</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

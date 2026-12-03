import type { Metadata } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/600.css";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import LineIcon from "@/components/examples/LineIcon";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "The Flower Room | Sample website by Shed30",
    template: "%s | The Flower Room (Shed30 sample)",
  },
  description: "A sample florist website made by Shed30. The Flower Room is a made-up business.",
  robots: { index: false, follow: true },
};

function Cart() {
  return (
    <a href={`${BASE}/shop`} aria-label="Shop basket" className="text-[#3A2A2C] hover:text-[#8B4A56]">
      <LineIcon name="cart" size={24} />
    </a>
  );
}

export default function FlowerRoomLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#FBF7F3] font-body text-[#3A2A2C]">
      <SampleBanner brand="The Flower Room" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        extra={<Cart />}
        style={{
          header: "border-b border-[#EADCD5] bg-[#FBF7F3]/95 backdrop-blur-sm",
          link: "text-[15px] text-[#3A2A2C] hover:text-[#8B4A56]",
          active: "border-[#8B4A56] text-[15px] font-semibold text-[#8B4A56]",
          menuButton: "rounded-full border border-[#8B4A56] bg-transparent px-4 py-1.5 text-[15px] text-[#8B4A56]",
          menu: "border-t border-[#EADCD5] bg-[#FBF7F3]",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#5E2F39] text-[#F3E3DE]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo light />
            <p className="mt-3 mb-0 max-w-[280px] opacity-85">Locally sourced flowers and thoughtful design, made in Tauranga.</p>
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] italic">Visit us</p>
            <p className="m-0 opacity-85">{CONTACT.address}</p>
            {CONTACT.hours.map((h) => (
              <p key={h} className="m-0 opacity-85">
                {h}
              </p>
            ))}
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] italic">Say hello</p>
            <p className="m-0 opacity-85">{CONTACT.phone}</p>
            <p className="m-0 opacity-85">{CONTACT.email}</p>
            <div className="mt-3 flex gap-3">
              <LineIcon name="instagram" size={24} />
              <LineIcon name="facebook" size={24} />
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] opacity-75 md:px-8">
            <span>© The Flower Room (sample)</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

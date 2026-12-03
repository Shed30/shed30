import type { Metadata } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import LineIcon from "@/components/examples/LineIcon";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "Balance Health & Wellness | Sample website by Shed30",
    template: "%s | Balance (Shed30 sample)",
  },
  description: "A sample wellness studio website made by Shed30. Balance Health & Wellness is a made-up business.",
  robots: { index: false, follow: true },
};

export default function BalanceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F5F2EA] font-body text-[#2E3A2B]">
      <SampleBanner brand="Balance Health & Wellness" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        cta={["/contact#book", "Book Now"]}
        style={{
          header: "border-b border-[#E2DDCF] bg-[#F5F2EA]/95 backdrop-blur-sm",
          link: "text-[15px] text-[#2E3A2B] hover:text-[#3F6B3A]",
          active: "border-[#3F6B3A] text-[15px] font-semibold text-[#2E3A2B]",
          cta: "rounded-md bg-[#2F4F2B] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#233D20] hover:text-white",
          menuButton: "rounded-md border border-[#3F6B3A] bg-transparent px-4 py-1.5 text-[15px] text-[#3F6B3A]",
          menu: "border-t border-[#E2DDCF] bg-[#F5F2EA]",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#2F4F2B] text-[#E6EBDD]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo light />
            <p className="mt-3 mb-0 max-w-[280px] opacity-85">Move. Nourish. Rest. Thrive.</p>
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Studio hours</p>
            {CONTACT.hours.map((h) => (
              <p key={h} className="m-0 opacity-85">
                {h}
              </p>
            ))}
          </div>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Visit</p>
            <p className="m-0 opacity-85">{CONTACT.address.join(", ")}</p>
            <p className="m-0 opacity-85">{CONTACT.phone}</p>
            <div className="mt-3 flex gap-3">
              <LineIcon name="instagram" size={24} />
              <LineIcon name="facebook" size={24} />
              <LineIcon name="youtube" size={24} />
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] opacity-75 md:px-8">
            <span>© Balance Health &amp; Wellness (sample)</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

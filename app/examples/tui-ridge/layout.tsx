import type { Metadata } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/600.css";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "Tui Ridge Retreat | Sample website by Shed30",
    template: "%s | Tui Ridge Retreat (Shed30 sample)",
  },
  description: "A sample accommodation website made by Shed30. Tui Ridge Retreat is a made-up business.",
  robots: { index: false, follow: true },
};

export default function TuiRidgeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#FAF8F3] font-body text-[#1E2B2C]">
      <SampleBanner brand="Tui Ridge Retreat" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        cta={["/book", "Book Now"]}
        style={{
          header: "border-b border-[#E7E1D4] bg-[#FAF8F3]/95 backdrop-blur-sm",
          link: "text-[15px] text-[#1E2B2C] hover:text-[#0F5257]",
          active: "border-[#B86A4B] text-[15px] font-semibold text-[#1E2B2C]",
          cta: "rounded-md bg-[#0F5257] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#0A3E42] hover:text-white",
          menuButton: "rounded-md border border-[#0F5257] bg-transparent px-4 py-1.5 text-[15px] text-[#0F5257]",
          menu: "border-t border-[#E7E1D4] bg-[#FAF8F3]",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#0F3A3D] text-[#DDE7E4]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo light />
            <p className="mt-3 mb-0 max-w-[280px] opacity-85">Boutique stays in the heart of the high country.</p>
          </div>
          <nav aria-label="Footer">
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Explore</p>
            <ul className="m-0 grid list-none grid-cols-2 gap-y-1.5 p-0">
              {[...NAV, ["/book", "Book"] as [string, string]].map(([href, label]) => (
                <li key={label}>
                  <a href={BASE + href} className="text-[#DDE7E4] no-underline hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="m-0 mb-2 font-serif text-[19px] text-white">Get in touch</p>
            <p className="m-0 opacity-85">{CONTACT.phone}</p>
            <p className="m-0 opacity-85">{CONTACT.email}</p>
            <p className="m-0 opacity-85">{CONTACT.address.join(", ")}</p>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] opacity-75 md:px-8">
            <span>© Tui Ridge Retreat (sample)</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

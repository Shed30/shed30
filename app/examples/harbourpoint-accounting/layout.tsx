import type { Metadata } from "next";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "HarbourPoint Accounting | Sample website by Shed30",
    template: "%s | HarbourPoint Accounting (Shed30 sample)",
  },
  description: "A sample accounting firm website made by Shed30. HarbourPoint Accounting is a made-up business.",
  robots: { index: false, follow: true },
};

export default function HarbourPointLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white font-body text-[#1B2B45]">
      <SampleBanner brand="HarbourPoint Accounting" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        cta={["/contact", "Talk to Us"]}
        style={{
          header: "border-b border-[#DCE7F3] bg-white/95 backdrop-blur-sm",
          link: "font-display text-[15px] font-semibold text-[#1B2B45] hover:text-[#0E5BB5]",
          active: "border-[#0E5BB5] font-display text-[15px] font-semibold text-[#0D3B78]",
          cta: "rounded-md bg-[#0E5BB5] px-5 py-2.5 font-display text-[15px] font-bold text-white hover:bg-[#0B4A93] hover:text-white",
          menuButton: "rounded-md border border-[#0E5BB5] bg-white px-4 py-1.5 font-display text-[15px] font-bold text-[#0E5BB5]",
          menu: "border-t border-[#DCE7F3] bg-white font-display font-semibold",
        }}
      />
      <main id="main">{children}</main>
      <footer className="bg-[#0D3B78] text-[#D6E6F8]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-3 md:px-8">
          <div>
            <Logo light />
            <p className="mt-3 mb-0 max-w-[280px]">Practical advice for growing New Zealand businesses.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="m-0 grid list-none grid-cols-2 gap-y-1.5 p-0">
              {NAV.map(([href, label]) => (
                <li key={label}>
                  <a href={BASE + href} className="text-[#D6E6F8] no-underline hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="m-0">{CONTACT.phone}</p>
            <p className="m-0">{CONTACT.email}</p>
            <p className="m-0">{CONTACT.address.join(", ")}</p>
            <p className="m-0">{CONTACT.hours}</p>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] md:px-8">
            <span>© HarbourPoint Accounting (sample). Made-up business and team.</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

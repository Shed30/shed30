import type { Metadata } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/playfair-display/400.css";
import LineIcon from "@/components/examples/LineIcon";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "Anna Reed Photography | Sample website by Shed30",
    template: "%s | Anna Reed Photography (Shed30 sample)",
  },
  description: "A sample photographer's website made by Shed30. Anna Reed is a made-up photographer.",
  robots: { index: false, follow: true },
};

export default function AnnaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#1A2030] font-body text-white">
      <SampleBanner brand="Anna Reed Photography" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        style={{
          header: "bg-[#141926]/95 backdrop-blur-sm border-b border-white/10",
          link: "text-[15px] text-white/80 hover:text-white",
          active: "border-[#E06C8A] text-[15px] font-semibold text-white",
          menuButton: "rounded-md border border-white/40 bg-transparent px-4 py-1.5 text-[15px] text-white",
          menu: "border-t border-white/10 bg-[#141926]",
        }}
      />
      <main id="main">{children}</main>
      <footer className="border-t border-white/10 bg-[#141926] text-white/70">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-5 py-10 text-[15px] md:px-8">
          <Logo />
          <div className="flex items-center gap-4">
            <span>{CONTACT.email}</span>
            <LineIcon name="instagram" size={22} />
            <LineIcon name="facebook" size={22} />
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] md:px-8">
            <span>© Anna Reed Photography (sample). Anna Reed is a made-up photographer.</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

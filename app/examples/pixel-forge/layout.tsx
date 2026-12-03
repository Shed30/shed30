import type { Metadata } from "next";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, CONTACT, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "Pixel Forge Creative Media | Sample website by Shed30",
    template: "%s | Pixel Forge (Shed30 sample)",
  },
  description: "A sample creative studio website made by Shed30. Pixel Forge is a made-up business.",
  robots: { index: false, follow: true },
};

export default function PixelForgeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0E0B1F] font-body text-white">
      <SampleBanner brand="Pixel Forge Creative Media" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        cta={["/contact", "Get a Quote"]}
        style={{
          header: "border-b border-white/10 bg-[#0E0B1F]/95 backdrop-blur-sm",
          link: "font-display text-[15px] font-semibold text-white/75 hover:text-white",
          active: "border-[#A855F7] font-display text-[15px] font-semibold text-white",
          cta: "rounded-md bg-gradient-to-r from-[#9333EA] to-[#C026D3] px-5 py-2.5 font-display text-[15px] font-bold text-white hover:from-[#7E22CE] hover:to-[#A21CAF] hover:text-white",
          menuButton: "rounded-md border border-white/30 bg-transparent px-4 py-1.5 font-display text-[15px] font-bold text-white",
          menu: "border-t border-white/10 bg-[#0E0B1F] font-display font-semibold",
        }}
      />
      <main id="main">{children}</main>
      <footer className="border-t border-white/10 bg-[#08061A] text-white/65">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-5 py-10 text-[15px] md:px-8">
          <Logo />
          <p className="m-0">
            {CONTACT.email} · {CONTACT.place}
          </p>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] md:px-8">
            <span>© Pixel Forge Creative Media (sample)</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

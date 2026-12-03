import type { Metadata } from "next";
import "@fontsource/fredoka/400.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import LineIcon from "@/components/examples/LineIcon";
import SampleBanner, { MadeByShed30 } from "@/components/examples/SampleBanner";
import SampleNav from "@/components/examples/SampleNav";
import { BASE, BLOB, CONTACT, IMG, NAV } from "./data";
import Logo from "./Logo";

export const metadata: Metadata = {
  title: {
    default: "Little Explorers Early Learning | Sample website by Shed30",
    template: "%s | Little Explorers (Shed30 sample)",
  },
  description: "A sample early learning centre website made by Shed30. Little Explorers is a made-up business.",
  robots: { index: false, follow: true },
};

export default function LittleExplorersLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-clip bg-[#FFFCF5] font-body text-[#1C2C5B]">
      <SampleBanner brand="Little Explorers Early Learning" />
      <SampleNav
        base={BASE}
        links={NAV}
        logo={<Logo />}
        style={{
          header: "border-b border-[#EFE8D8] bg-white/95 backdrop-blur-sm",
          link: "font-round text-[15px] font-medium text-[#1C2C5B] hover:text-[#1E7FC1]",
          active: "border-[#F7931E] font-round text-[15px] font-semibold text-[#1C2C5B]",
          menuButton: "rounded-full border-2 border-[#0F6E6A] bg-white px-4 py-1.5 font-round text-[15px] font-semibold text-[#0F6E6A]",
          menu: "border-t border-[#EFE8D8] bg-white font-round",
        }}
      />
      <main id="main">{children}</main>

      <footer className="relative overflow-hidden bg-[#1E5FA8] text-white">
        <div aria-hidden="true" className={`absolute -top-24 -left-20 h-72 w-72 bg-[#3BA7E0] opacity-60 ${BLOB.a}`} />
        <div aria-hidden="true" className={`absolute -right-16 -bottom-24 h-64 w-64 bg-[#8CC63F] opacity-70 ${BLOB.b}`} />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:grid-cols-[1fr_1.1fr] md:px-8">
          <img
            src={`${IMG}/footer-kids.webp`}
            alt="Two children sitting on a log watching the sunset"
            loading="lazy"
            className={`block aspect-[4/5] w-full max-w-[360px] object-cover ${BLOB.c}`}
          />
          <div>
            <Logo light />
            <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-y-2 p-0 font-round text-[17px]">
              {NAV.map(([href, label]) => (
                <li key={label}>
                  <a href={BASE + href} className="text-white no-underline hover:text-[#FFC93C]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="m-0 mt-6 text-[15px] text-white/85">
              {CONTACT.address.join(", ")} · {CONTACT.phone}
            </p>
            <div className="mt-4 flex gap-3">
              <LineIcon name="facebook" size={26} />
              <LineIcon name="instagram" size={26} />
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/20">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 py-4 text-[13px] text-white/80 md:px-8">
            <span>© Little Explorers Early Learning (sample). Images are for illustration only.</span>
            <MadeByShed30 />
          </div>
        </div>
      </footer>
    </div>
  );
}

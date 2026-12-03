import type { Metadata } from "next";
import SiteNav, { Logo } from "./SiteNav";
import { BASE, CONTACT, NAV } from "./data";

// Shared frame for every page of the Ridgeview Builders sample site.

export const metadata: Metadata = {
  title: {
    default: "Ridgeview Builders | Sample website by Shed30",
    template: "%s | Ridgeview Builders (Shed30 sample)",
  },
  description: "A sample builder's website made by Shed30. Ridgeview Builders is a made-up business.",
  robots: { index: false, follow: true },
};

export default function RidgeviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F5F3EF] text-[#1B1E21]">
      <div className="bg-[#193B55] px-4 py-2 text-center text-[14px] text-[#F7F4EC]">
        Sample website made by Shed30. Ridgeview Builders is a made-up business.{" "}
        <a href="/examples" className="font-bold text-[#8FD6D2] hover:text-white">
          ← Back to examples
        </a>
      </div>

      <SiteNav />

      <main id="main">{children}</main>

      <footer className="bg-[#0B0C0D] text-white/65">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 text-[15px] md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
          <div>
            <Logo />
            <p className="mt-4 mb-0 max-w-[300px]">Quality construction for homes and businesses across the Bay of Plenty.</p>
          </div>
          <nav aria-label="Footer">
            <p className="m-0 mb-3 text-[13px] font-bold tracking-[0.14em] text-white uppercase">Pages</p>
            <ul className="m-0 grid list-none grid-cols-2 gap-y-2 p-0">
              {NAV.map(([href, label]) => (
                <li key={label}>
                  <a href={BASE + href} className="text-white/65 no-underline hover:text-[#F26B1D]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="m-0 mb-3 text-[13px] font-bold tracking-[0.14em] text-white uppercase">Get in touch</p>
            <p className="m-0">{CONTACT.phone}</p>
            <p className="m-0">{CONTACT.email}</p>
            <p className="m-0">{CONTACT.address}</p>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-5 py-5 text-[13px] md:px-8">
            <span>© Ridgeview Builders (sample). Licensed Building Practitioners.</span>
            <span>
              Website by{" "}
              <a href="/" className="font-bold text-[#8FD6D2] hover:text-white">
                Shed30
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import { BASE, IMG } from "../data";
import { BTN, Hero, TalkBand } from "../ui";

export const metadata: Metadata = { title: "About" };

const points: [LineIconName, string, string][] = [
  ["handshake", "Experienced", "Qualified, knowledgeable and up to date."],
  ["people", "Personal Service", "A responsive, down-to-earth team."],
  ["pin", "Locally Focused", "Proudly supporting our regional community."],
];

export default function HarbourPointAbout() {
  return (
    <>
      <Hero
        title="About HarbourPoint"
        text="We're a local accounting firm with a passion for helping New Zealand businesses succeed. Our approach is practical, friendly and focused on what matters most to you."
        img={`${IMG}/jetty.webp`}
        alt="A wooden jetty leading out to moored yachts"
      >
        <ul className="m-0 list-none space-y-5 p-0">
          {points.map(([icon, t, d]) => (
            <li key={t} className="flex items-start gap-4">
              <LineIcon name={icon} size={38} className="shrink-0 text-[#0E5BB5]" />
              <span>
                <span className="block font-display text-[19px] font-extrabold text-[#0D3B78]">{t}</span>
                <span className="text-[16px] text-[#4A5A73]">{d}</span>
              </span>
            </li>
          ))}
        </ul>
        <a href={`${BASE}/team`} className={`${BTN} mt-8`}>
          Meet the Team →
        </a>
      </Hero>
      <TalkBand />
    </>
  );
}

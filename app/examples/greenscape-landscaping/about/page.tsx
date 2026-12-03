import type { Metadata } from "next";
import IconStrip from "@/components/examples/IconStrip";
import { IMG } from "../data";
import { Hero, QuoteBand } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function GreenScapeAbout() {
  return (
    <>
      <Hero
        light
        title="About GreenScape"
        text="We're a local landscaping team passionate about creating beautiful, practical and sustainable outdoor spaces across New Zealand."
        img={`${IMG}/pohutukawa.webp`}
        alt="Red pōhutukawa flowers against a blue sky"
      />
      <IconStrip
        iconClass="text-[#2E6B1F]"
        labelClass="font-display text-[19px] font-extrabold"
        subClass="text-[15px] text-[#4C5A48]"
        className="pb-14"
        items={[
          ["people", "Experienced Team", "Skilled, friendly and reliable professionals."],
          ["leaf", "Sustainable Choices", "Planting and practices that are good for your space and the environment."],
          ["pin", "Locally Focused", "Proudly supporting our local community."],
        ]}
      />
      <QuoteBand />
    </>
  );
}

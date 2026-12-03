// Content for the Metro Auto Care sample site. Metro Auto Care is a made-up business.
// Photos live in public/images/examples/metro-auto. Replace a file with one of the same name to swap a photo.

import type { LineIconName } from "@/components/examples/LineIcon";

export const BASE = "/examples/metro-auto-care";
export const IMG = "/images/examples/metro-auto";
export const RED = "#E21F26";
export const DARK = "#15171A";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/services", "Services"],
  ["/wof", "WOF"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "workshop@metroauto.example",
  address: ["45 Industrial Avenue", "Tauranga"],
  hours: ["Mon to Fri, 7:30am to 5:30pm", "Sat, 8am to 12pm"],
};

export const services: { name: string; icon: LineIconName; img: string; text: string; from: string }[] = [
  { name: "Vehicle Servicing", icon: "wrench", img: `${IMG}/servicing.webp`, text: "Logbook and general servicing for all makes, with oil, filters and a full safety check.", from: "from $189" },
  { name: "Brakes", icon: "shield", img: `${IMG}/brakes.webp`, text: "Pads, rotors, fluid and a free brake check if something doesn't feel right.", from: "free check" },
  { name: "Tyres", icon: "tyre", img: `${IMG}/tyres.webp`, text: "New tyres, puncture repairs, wheel alignment and balancing.", from: "from $25" },
  { name: "Batteries", icon: "battery", img: `${IMG}/batteries.webp`, text: "Battery testing and replacement, including hybrids and start-stop vehicles.", from: "free test" },
  { name: "Repairs", icon: "gear", img: `${IMG}/repairs.webp`, text: "Diagnostics, cambelts, clutches, suspension and engine repairs.", from: "quote first" },
  { name: "Air Conditioning", icon: "snowflake", img: `${IMG}/air-con.webp`, text: "Re-gas, leak tests and cabin filters to keep the air clean and cold.", from: "from $149" },
];

export const SERVICE_TYPES = ["WOF", "Vehicle Service", "Brakes", "Tyres", "Battery", "Repairs", "Air Conditioning", "Not sure"];

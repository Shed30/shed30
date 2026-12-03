// Content for the GreenScape Landscaping sample site. GreenScape is a made-up business.
// Photos live in public/images/examples/greenscape. Replace a file with one of the same name to swap a photo.

import type { LineIconName } from "@/components/examples/LineIcon";

export const BASE = "/examples/greenscape-landscaping";
export const IMG = "/images/examples/greenscape";
export const FOREST = "#12301C";
export const CREAM = "#F4F2E8";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "027 000 0000",
  email: "hello@greenscape.example",
  place: "Tauranga, New Zealand",
  hours: ["Mon to Fri, 7:30am to 5pm", "Sat, by arrangement"],
};

export const services: { name: string; text: string; img: string; icon: LineIconName }[] = [
  { name: "Landscape Design", text: "Creative, practical designs tailored to your space and lifestyle.", img: `${IMG}/design.webp`, icon: "leaf" },
  { name: "Construction & Build", text: "Decks, patios, retaining walls, paths and outdoor living spaces.", img: `${IMG}/construction.webp`, icon: "layers" },
  { name: "Garden Creation", text: "Planting, garden makeovers and functional, low-maintenance landscapes.", img: `${IMG}/creation.webp`, icon: "sprout" },
  { name: "Garden Maintenance", text: "Regular care to keep your outdoor space looking its best.", img: `${IMG}/maintenance.webp`, icon: "wrench" },
  { name: "Irrigation & Drainage", text: "Efficient watering and smart drainage solutions.", img: `${IMG}/irrigation.webp`, icon: "cloud" },
  { name: "Outdoor Lighting", text: "Add ambience, safety and extend the use of your space.", img: `${IMG}/lighting.webp`, icon: "sun" },
];

export type ProjectType = "Gardens" | "Decks & Patios" | "Retaining Walls" | "Outdoor Living";

export const projects: { title: string; type: ProjectType; place: string; img: string; big?: boolean }[] = [
  { title: "Covered pergola and deck", type: "Outdoor Living", place: "Bethlehem", img: `${IMG}/pergola.webp`, big: true },
  { title: "Native garden steps", type: "Retaining Walls", place: "Mount Maunganui", img: `${IMG}/steps.webp` },
  { title: "Courtyard dining", type: "Decks & Patios", place: "Ōtūmoetai", img: `${IMG}/dining.webp` },
  { title: "Lavender and rock garden", type: "Gardens", place: "Pāpāmoa", img: `${IMG}/lavender.webp` },
  { title: "Family lawn and borders", type: "Gardens", place: "Te Puna", img: `${IMG}/lawn.webp` },
  { title: "Stone path and planting", type: "Gardens", place: "Greerton", img: `${IMG}/creation.webp` },
];

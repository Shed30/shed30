// Content for the Pixel Forge Creative Media sample site. Pixel Forge is a made-up business.
// Photos live in public/images/examples/pixel-forge. Replace a file with one of the same name to swap a photo.

import type { LineIconName } from "@/components/examples/LineIcon";

export const BASE = "/examples/pixel-forge";
export const IMG = "/images/examples/pixel-forge";
export const INK = "#0E0B1F";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/services", "Services"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = { phone: "07 000 0000", email: "studio@pixelforge.example", place: "Tauranga, Aotearoa New Zealand" };

export const services: { name: string; text: string; img: string; icon: LineIconName }[] = [
  { name: "Video Production", text: "Short films, documentaries, series and branded content.", img: `${IMG}/video.webp`, icon: "camera" },
  { name: "Animation & Motion", text: "2D, 3D and motion graphics for story and learning.", img: `${IMG}/animation.webp`, icon: "layers" },
  { name: "Post Production", text: "Editing, colour, sound and final delivery.", img: `${IMG}/post.webp`, icon: "image" },
  { name: "Graphic Design", text: "Branding, key art, titles and campaign materials.", img: `${IMG}/graphic.webp`, icon: "star" },
  { name: "Web & Digital Media", text: "Websites, interactive media and content platforms.", img: `${IMG}/web.webp`, icon: "cloud" },
  { name: "Creative Strategy", text: "From concept development to audience and rollout.", img: `${IMG}/strategy.webp`, icon: "sun" },
];

export type WorkType = "Film" | "Series" | "Animation" | "Campaigns";

export const work: { slug?: string; title: string; type: WorkType; label: string; img: string }[] = [
  { slug: "the-consequences", title: "The Consequences", type: "Film", label: "Feature Film (In Development)", img: `${IMG}/consequences.webp` },
  { slug: "bailie-and-eve", title: "Bailie & Eve", type: "Series", label: "Character Series", img: `${IMG}/bailie-eve.webp` },
  { title: "Coastal Voices", type: "Series", label: "Documentary Series", img: `${IMG}/coastal-voices.webp` },
  { title: "The Last Lantern", type: "Animation", label: "Animated Short", img: `${IMG}/last-lantern.webp` },
  { title: "Nature Next", type: "Campaigns", label: "Environmental Campaign", img: `${IMG}/nature-next.webp` },
  { title: "Festival Stories", type: "Campaigns", label: "Event Content", img: `${IMG}/festival.webp` },
];

export type Project = {
  title: string;
  tags: string[];
  intro: string;
  facts: [LineIconName, string][];
  story: string;
  hero: string;
  stills: string[];
};

export const projects: Record<string, Project> = {
  "the-consequences": {
    title: "The Consequences",
    tags: ["Feature Film", "In Development"],
    intro:
      "A psychological drama that explores choice, power and the ripple effect of a single decision. A contemporary story with universal relevance.",
    facts: [
      ["clipboard", "Drama / Thriller"],
      ["clock", "Feature length (90 mins)"],
      ["pin", "New Zealand"],
      ["calendar", "In development"],
    ],
    story: "When a split-second decision changes everything, one woman is forced to confront the truth, the fallout, and the cost of keeping a secret.",
    hero: `${IMG}/consequences-hero.webp`,
    stills: ["c1", "c2", "c3", "c4"].map((s) => `${IMG}/${s}.webp`),
  },
  "bailie-and-eve": {
    title: "Bailie & Eve",
    tags: ["Series", "Development"],
    intro:
      "A warm, witty and honest series about an unlikely friendship between two women at different stages of life, navigating change, loss and new beginnings.",
    facts: [
      ["image", "Drama / Comedy"],
      ["layers", "Series (6 x 30 mins)"],
      ["pin", "Aotearoa New Zealand"],
      ["calendar", "Development"],
    ],
    story:
      "Bailie is practical, grounded and a bit stuck. Eve is bold, creative and always up for a new adventure. Together they discover that it's never too late to make life a little bigger.",
    hero: `${IMG}/bailie-hero.webp`,
    stills: ["b1", "b2", "b3", "b4"].map((s) => `${IMG}/${s}.webp`),
  },
};

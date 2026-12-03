// Content for the Anna Reed Photography sample site. Anna Reed is a made-up photographer.
// Photos live in public/images/examples/anna-reed. Replace a file with one of the same name to swap a photo.

export const BASE = "/examples/anna-reed-photography";
export const IMG = "/images/examples/anna-reed";
export const NAVY = "#1A2030";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/portfolio", "Portfolio"],
  ["/prints", "Prints"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "027 000 0000",
  email: "hello@annareed.example",
  place: "Tauranga, New Zealand",
};

export type Category = "Landscapes" | "People" | "Nature" | "Travel";

export const photos: { title: string; category: Category; img: string }[] = [
  { title: "Southern Alps reflection", category: "Landscapes", img: `${IMG}/mountains-lake.webp` },
  { title: "Pou whakairo", category: "Travel", img: `${IMG}/carving.webp` },
  { title: "Sea stacks at dawn", category: "Landscapes", img: `${IMG}/beach-rocks.webp` },
  { title: "Pōhutukawa in bloom", category: "Nature", img: `${IMG}/pohutukawa.webp` },
  { title: "Lake jetty, first light", category: "Landscapes", img: `${IMG}/jetty.webp` },
  { title: "Koru", category: "Nature", img: `${IMG}/fern.webp` },
  { title: "Lupins and the mountain", category: "Travel", img: `${IMG}/lupins.webp` },
  { title: "Last wave", category: "People", img: `${IMG}/surfer.webp` },
  { title: "Bush waterfall", category: "Nature", img: `${IMG}/waterfall.webp` },
];

export const landscapes: { title: string; img: string }[] = [
  { title: "Southern Alps reflection", img: `${IMG}/landscape-wide.webp` },
  { title: "The lone tree", img: `${IMG}/hero.webp` },
  { title: "Sea stacks at dawn", img: `${IMG}/beach-rocks.webp` },
  { title: "Lupins and the mountain", img: `${IMG}/lupins.webp` },
  { title: "Lake jetty, first light", img: `${IMG}/jetty.webp` },
  { title: "Island at sunset", img: `${IMG}/coast.webp` },
];

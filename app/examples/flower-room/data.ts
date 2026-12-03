// Content for The Flower Room sample site. The Flower Room is a made-up business.
// Photos live in public/images/examples/flower-room. Replace a file with one of the same name to swap a photo.

export const BASE = "/examples/flower-room";
export const IMG = "/images/examples/flower-room";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/shop", "Shop"],
  ["/weddings", "Weddings"],
  ["/events", "Events"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "hello@flowerroom.example",
  address: "123 Willow Street, Tauranga",
  hours: ["Mon to Fri, 9am to 5:30pm", "Sat, 9am to 4pm"],
};

export type Category = "Bouquets" | "Arrangements" | "Plants";

export const products: { name: string; price: number; category: Category; img: string; text: string }[] = [
  { name: "Pastel Bouquet", price: 75, category: "Bouquets", img: `${IMG}/pastel-bouquet.webp`, text: "Soft pinks, peach roses and lisianthus, hand-tied." },
  { name: "Native Arrangement", price: 95, category: "Arrangements", img: `${IMG}/native-arrangement.webp`, text: "Protea, leucadendron and native foliage in a glass vase." },
  { name: "Bright & Cheerful", price: 65, category: "Bouquets", img: `${IMG}/bright-cheerful.webp`, text: "Gerberas, roses and sunny colour to lift any day." },
  { name: "Elegant Whites", price: 85, category: "Arrangements", img: `${IMG}/elegant-whites.webp`, text: "White roses and ranunculus with fresh greenery." },
  { name: "Seasonal Posy", price: 55, category: "Bouquets", img: `${IMG}/seasonal-posy.webp`, text: "The florist's pick of the week's freshest blooms." },
  { name: "Plant Gift Box", price: 60, category: "Plants", img: `${IMG}/plant-gift-box.webp`, text: "Two easy-care indoor plants in ceramic pots." },
];

export const events: { title: string; text: string; img: string }[] = [
  { title: "Corporate Events", text: "Table centrepieces, foyer pieces and weekly office flowers.", img: `${IMG}/corporate-events.webp` },
  { title: "Birthdays & Anniversaries", text: "Cake flowers, table runners and bouquets to mark the day.", img: `${IMG}/birthdays.webp` },
  { title: "Special Occasions", text: "Arches, aisles and installations for the moments that matter.", img: `${IMG}/special-occasions.webp` },
];

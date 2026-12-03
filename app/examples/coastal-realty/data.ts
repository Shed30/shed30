// Content for the Coastal Realty sample site. Coastal Realty is a made-up business, and its listings are made up.
// Photos live in public/images/examples/coastal-realty. Replace a file with one of the same name to swap a photo.

export const BASE = "/examples/coastal-realty";
export const IMG = "/images/examples/coastal-realty";
export const SAND = "#F7F6F2";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/buy", "Buy"],
  ["/sell", "Sell"],
  ["/rent", "Rent"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "hello@coastalrealty.example",
  address: ["123 Oceanview Road", "Mount Maunganui"],
  hours: ["Mon to Fri, 8:30am to 5pm", "Sat, by appointment"],
};

export const LOCATIONS = ["Tauranga", "Mount Maunganui", "Pāpāmoa", "Te Puna"];

export type Listing = { place: string; type: "House" | "Lifestyle" | "Townhouse"; price: number; beds: number; baths: number; cars: number; img: string; title: string };

export const forSale: Listing[] = [
  { title: "Sea views and sunny decks", place: "Tauranga", type: "House", price: 1250000, beds: 3, baths: 2, cars: 2, img: `${IMG}/tauranga-house.webp` },
  { title: "Modern living near the Mount", place: "Mount Maunganui", type: "House", price: 1890000, beds: 4, baths: 2, cars: 2, img: `${IMG}/mount-house.webp` },
  { title: "Clifftop cottage", place: "Pāpāmoa", type: "House", price: 980000, beds: 3, baths: 2, cars: 1, img: `${IMG}/papamoa-house.webp` },
  { title: "Rolling lifestyle block", place: "Te Puna", type: "Lifestyle", price: 2250000, beds: 4, baths: 3, cars: 4, img: `${IMG}/tepuna-lifestyle.webp` },
];

export const forRent: Listing[] = [
  { title: "Family home with garage", place: "Pāpāmoa", type: "House", price: 680, beds: 3, baths: 2, cars: 2, img: `${IMG}/rent-1.webp` },
  { title: "Indoor-outdoor living", place: "Tauranga", type: "House", price: 750, beds: 4, baths: 2, cars: 2, img: `${IMG}/rent-2.webp` },
  { title: "Character bungalow", place: "Mount Maunganui", type: "House", price: 620, beds: 3, baths: 1, cars: 1, img: `${IMG}/rent-3.webp` },
];

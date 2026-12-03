// Content for the Tui Ridge Retreat sample site. Tui Ridge is a made-up business.
// Photos live in public/images/examples/tui-ridge. Replace a file with one of the same name to swap a photo.

export const BASE = "/examples/tui-ridge";
export const IMG = "/images/examples/tui-ridge";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/stays", "Stays"],
  ["/explore", "Explore"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "03 000 0000",
  email: "stay@tuiridge.example",
  address: ["Tui Ridge Road", "Central Otago"],
};

export const stays: {
  name: string;
  text: string;
  guests: number;
  beds: number;
  price: number;
  img: string;
  features: string[];
}[] = [
  {
    name: "The Ridge Cabin",
    text: "A private cabin with floor-to-ceiling windows and mountain views from the bed.",
    guests: 2,
    beds: 1,
    price: 285,
    img: `${IMG}/ridge-cabin.webp`,
    features: ["King bed", "Outdoor bath", "Wood burner", "Kitchenette"],
  },
  {
    name: "The Lake House",
    text: "A spacious retreat for families or small groups, with a deck over the lake.",
    guests: 4,
    beds: 2,
    price: 420,
    img: `${IMG}/lake-house.webp`,
    features: ["Two bedrooms", "Full kitchen", "Covered deck", "Kayaks to borrow"],
  },
  {
    name: "The Tui Studio",
    text: "A cosy, modern studio tucked into native bush, with birdsong at breakfast.",
    guests: 2,
    beds: 1,
    price: 195,
    img: `${IMG}/tui-studio.webp`,
    features: ["Queen bed", "Rain shower", "Private courtyard", "Breakfast basket"],
  },
];

export const explore: { title: string; text: string; img: string }[] = [
  { title: "Hiking & Trails", text: "Ridge walks from the front door, from an easy hour to a full day up to the tops.", img: `${IMG}/hiking.webp` },
  { title: "Lakes & Waterways", text: "Kayak the lake at sunrise, swim from the jetty or try your luck with a rod.", img: `${IMG}/lakes.webp` },
  { title: "Wildlife & Nature", text: "Tūī, bellbirds and kererū in the bush, and the odd kea on the high trails.", img: `${IMG}/wildlife.webp` },
  { title: "Local Food & Wine", text: "Cellar doors, orchards and a Saturday market, all within half an hour.", img: `${IMG}/food-wine.webp` },
];

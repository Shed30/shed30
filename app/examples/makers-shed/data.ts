// Content for The Maker's Shed sample site. The Maker's Shed is a made-up business.
// Photos live in public/images/examples/makers-shed. Replace a file with one of the same name to swap a photo.

export const BASE = "/examples/makers-shed";
export const IMG = "/images/examples/makers-shed";
export const PAPER = "#F6F1E6";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/shop", "Shop"],
  ["/workshops", "Workshops"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "hello@makersshed.example",
  address: ["123 Workshop Lane", "Tauranga"],
  hours: ["Wed to Sat, 10am to 4pm", "Sun, 10am to 2pm", "Mon and Tue, closed"],
};

export type Category = "Ceramics" | "Textiles" | "Wood" | "Home & Gifts";

export const products: { slug: string; name: string; price: number; category: Category; img: string; maker: string }[] = [
  { slug: "speckled-mug", name: "Speckled Mug", price: 28, category: "Ceramics", img: `${IMG}/speckled-mug.webp`, maker: "Clay & Co" },
  { slug: "linen-tea-towel", name: "Linen Tea Towel", price: 24, category: "Textiles", img: `${IMG}/tea-towel.webp`, maker: "Loom Studio" },
  { slug: "native-wood-board", name: "Native Wood Board", price: 59, category: "Wood", img: `${IMG}/wood-board.webp`, maker: "Rimu Works" },
  { slug: "woven-basket", name: "Woven Basket", price: 48, category: "Home & Gifts", img: `${IMG}/woven-basket.webp`, maker: "Harakeke Hands" },
  { slug: "nesting-bowls", name: "Nesting Bowls", price: 64, category: "Ceramics", img: `${IMG}/bowls.webp`, maker: "Clay & Co" },
  { slug: "woven-throw", name: "Woven Throw", price: 135, category: "Textiles", img: `${IMG}/throw.webp`, maker: "Loom Studio" },
  { slug: "planter-pot", name: "Speckled Planter", price: 42, category: "Ceramics", img: `${IMG}/plant-pot.webp`, maker: "Clay & Co" },
  { slug: "soy-candles", name: "Soy Candle Pair", price: 36, category: "Home & Gifts", img: `${IMG}/candles.webp`, maker: "Wick & Wax" },
];

export const workshops: { name: string; date: string; length: string; price: number; img: string; text: string }[] = [
  { name: "Pottery for Beginners", date: "Sat 14 Feb", length: "3 hours", price: 95, img: `${IMG}/pottery.webp`, text: "Get your hands muddy on the wheel and take home two pieces, glazed and fired." },
  { name: "Natural Dyeing", date: "Sat 28 Feb", length: "3 hours", price: 75, img: `${IMG}/dyeing.webp`, text: "Shibori folding and indigo dyeing on linen napkins you get to keep." },
  { name: "Basket Weaving", date: "Sat 7 Mar", length: "4 hours", price: 110, img: `${IMG}/weaving.webp`, text: "Weave a sturdy market basket from start to finish with a local maker." },
];

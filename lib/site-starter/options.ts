// Choices offered in the Site Starter wizard.
// To offer another template, add it to TEMPLATES. To add a colour palette, add it to PALETTES.

export type Template = {
  id: string;
  name: string; // the sample business it's based on
  style: string; // short description of the look
  goodFor: string;
  site: string; // link to the full sample site
  image: string; // screenshot in public/images/examples
};

export const TEMPLATES: Template[] = [
  {
    id: "ridgeview-builders",
    name: "Ridgeview",
    style: "Bold and practical, with a strong accent colour",
    goodFor: "Builders, trades and contractors",
    site: "/examples/ridgeview-builders",
    image: "/images/examples/ridgeview-builders.webp",
  },
  {
    id: "flower-room",
    name: "Flower Room",
    style: "Soft and elegant, with script headings",
    goodFor: "Florists, gift shops and makers",
    site: "/examples/flower-room",
    image: "/images/examples/flower-room.webp",
  },
  {
    id: "tui-ridge",
    name: "Tui Ridge",
    style: "Calm and outdoorsy, with big photos",
    goodFor: "Accommodation, tourism and venues",
    site: "/examples/tui-ridge",
    image: "/images/examples/tui-ridge-retreat.webp",
  },
  {
    id: "balance-wellness",
    name: "Balance",
    style: "Light and gentle, with plenty of space",
    goodFor: "Health, wellness and therapy",
    site: "/examples/balance-wellness",
    image: "/images/examples/balance-wellness.webp",
  },
  {
    id: "harbourpoint-accounting",
    name: "HarbourPoint",
    style: "Clean and professional",
    goodFor: "Accountants, advisers and consultants",
    site: "/examples/harbourpoint-accounting",
    image: "/images/examples/harbourpoint-accounting.webp",
  },
  {
    id: "anna-reed-photography",
    name: "Anna Reed",
    style: "Minimal, so the photos do the talking",
    goodFor: "Photographers, artists and creatives",
    site: "/examples/anna-reed-photography",
    image: "/images/examples/anna-reed-photography.webp",
  },
];

export type Palette = {
  id: string;
  name: string;
  main: string; // headings, buttons, header
  accent: string; // highlights and links
  background: string; // page background
  text: string; // body text
};

// Each palette keeps body text readable on its background.
export const PALETTES: Palette[] = [
  { id: "harbour", name: "Harbour", main: "#1B3A57", accent: "#1F8A8A", background: "#F7F9FA", text: "#2B3237" },
  { id: "kowhai", name: "Kōwhai", main: "#2E3A2F", accent: "#E3A21A", background: "#FBF8F1", text: "#30332E" },
  { id: "bush", name: "Bush", main: "#24452F", accent: "#7FA35B", background: "#F5F7F2", text: "#2C332D" },
  { id: "pohutukawa", name: "Pōhutukawa", main: "#3A1F24", accent: "#C8333A", background: "#FCF7F5", text: "#352B2C" },
  { id: "tradie", name: "Tradie", main: "#1F2328", accent: "#F26B1D", background: "#F6F5F2", text: "#2A2D31" },
  { id: "blush", name: "Blush", main: "#5A3A45", accent: "#D98C9A", background: "#FDF7F6", text: "#3A3033" },
  { id: "sand", name: "Sand and sea", main: "#2F4858", accent: "#C9A66B", background: "#FAF7F0", text: "#2E3438" },
  { id: "charcoal", name: "Charcoal", main: "#111111", accent: "#6B6B6B", background: "#FFFFFF", text: "#222222" },
];

export const MAIN_ACTIONS = [
  "Phone or email me",
  "Ask for a quote",
  "Make a booking",
  "Buy something",
  "Visit my shop or location",
  "Find out about what I do",
];

// Pages that come with every starter site.
export const INCLUDED_PAGES = ["Home", "About", "Services", "Contact"];

// Extra pages made of text and images. Priced per page.
export const EXTRA_PAGE_IDEAS = ["Team", "FAQs", "Reviews", "Prices", "Our story", "Areas we cover"];

// Features with a fixed price. Prices are in pricing.ts.
export const FIXED_FEATURES = [
  { id: "gallery", label: "Gallery or portfolio page with filters" },
  { id: "requestForm", label: "Quote or booking request form (sends to your email)" },
] as const;

// Features that are quoted after Cheryl reviews the request.
export const QUOTED_FEATURES = [
  { id: "shop", label: "Online shop with payments and stock" },
  { id: "bookings", label: "Booking system with a live calendar" },
  { id: "updates", label: "News, events or blog that you update yourself" },
  { id: "logins", label: "Member or client logins" },
] as const;

export const MAX_IMAGES = 8;

// Content for the Ridgeview Builders sample site. Ridgeview is a made-up business.
// Photos live in public/images/examples/ridgeview. Replace a file with one of the same name to swap a photo.

export const BASE = "/examples/ridgeview-builders";
export const IMG = "/images/examples/ridgeview";
export const ORANGE = "#F26B1D";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/quote", "Quote"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "hello@ridgeview.example",
  address: "123 Harbour Road, Tauranga",
  hours: "Mon to Fri, 8am to 5pm",
};

export type IconName = "house" | "hammer" | "layers" | "tools";

export const services: {
  slug: string;
  icon: IconName;
  title: string;
  short: string;
  text: string;
  points: string[];
  img: string;
}[] = [
  {
    slug: "new-builds",
    icon: "house",
    title: "New Builds",
    short: "Custom homes built to suit your lifestyle and site.",
    text: "From a compact first home to a family home on a sloping section, we build to your plans or help you get them drawn. One fixed price, one project lead, start to finish.",
    points: ["Fixed-price contracts", "Help with plans and consents", "10-year build guarantee"],
    img: `${IMG}/new-builds.webp`,
  },
  {
    slug: "renovations",
    icon: "hammer",
    title: "Renovations",
    short: "Transform your existing home with quality, lasting updates.",
    text: "Kitchens, bathrooms and full makeovers. We make older homes warmer, drier and better laid out, and we find problems early so they don't become expensive later.",
    points: ["Kitchens and bathrooms", "Insulation and double glazing", "Re-cladding and re-roofing"],
    img: `${IMG}/renovations.webp`,
  },
  {
    slug: "extensions",
    icon: "layers",
    title: "Extensions",
    short: "Create more space and add value to your home.",
    text: "More room without the move. Extra bedrooms, bigger living spaces and indoor-outdoor flow, matched to your existing home so it looks like it was always there.",
    points: ["Extra bedrooms and living", "Second storeys", "Indoor-outdoor living"],
    img: `${IMG}/extensions.webp`,
  },
  {
    slug: "maintenance",
    icon: "tools",
    title: "Maintenance",
    short: "Trusted building support and repairs.",
    text: "Decks, rot repairs, doors that stick and jobs that keep getting put off. Our maintenance team handles the smaller work so your home stays in good shape.",
    points: ["Decks and pergolas", "Rot and weathertightness repairs", "Insurance and pre-sale work"],
    img: `${IMG}/maintenance.webp`,
  },
];

export type ProjectType = "New Builds" | "Renovations" | "Extensions";

export const projects: { title: string; type: ProjectType; place: string; time: string; img: string; text: string }[] = [
  {
    title: "Coastal Family Home",
    type: "New Builds",
    place: "Pāpāmoa",
    time: "28 weeks",
    img: `${IMG}/coastal-family-home.webp`,
    text: "A two-storey, four-bedroom home built for a growing family, a short walk from the beach.",
  },
  {
    title: "Modern Kitchen Reno",
    type: "Renovations",
    place: "Ōtūmoetai",
    time: "6 weeks",
    img: `${IMG}/modern-kitchen-reno.webp`,
    text: "A closed-in 1980s kitchen opened up into a bright space with an island and plenty of storage.",
  },
  {
    title: "Indoor Outdoor Living",
    type: "Extensions",
    place: "Bethlehem",
    time: "12 weeks",
    img: `${IMG}/indoor-outdoor-living.webp`,
    text: "A new living room with stacking doors onto a covered deck and views to the hills.",
  },
  {
    title: "Workshop Build",
    type: "New Builds",
    place: "Te Puna",
    time: "8 weeks",
    img: `${IMG}/workshop-build.webp`,
    text: "A double-height workshop and garage on a lifestyle block, clad in dark corrugate.",
  },
  {
    title: "Bathroom Upgrade",
    type: "Renovations",
    place: "Mount Maunganui",
    time: "4 weeks",
    img: `${IMG}/bathroom-upgrade.webp`,
    text: "A tired bathroom turned into a light, easy-clean space with a walk-in shower and freestanding bath.",
  },
  {
    title: "Home Extension",
    type: "Extensions",
    place: "Greerton",
    time: "10 weeks",
    img: `${IMG}/home-extension.webp`,
    text: "An extra bedroom and sunroom added to a weatherboard bungalow, matched to the original.",
  },
];

export const steps: [string, string][] = [
  ["Site visit", "We come and look, listen to what you want, and talk honestly about budget."],
  ["Fixed quote", "A clear, itemised price, so there are no surprises halfway through."],
  ["The build", "One project lead, weekly updates and a tidy site the whole way."],
  ["Handover", "A walk-through, a maintenance guide and our guarantee in writing."],
];

export const reviews: [string, string, string][] = [
  [
    "They kept us in the loop every week and finished a week early. The extension feels like it was always part of the house.",
    "Sam and Leah",
    "Bethlehem",
  ],
  ["The quote was the quote. No surprise costs, and the site was cleaner than our own garden.", "David", "Pāpāmoa"],
  [
    "We were nervous about renovating an older home. They found problems early and fixed them properly.",
    "Aroha",
    "Ōtūmoetai",
  ],
];

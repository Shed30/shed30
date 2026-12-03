// Content for the Little Explorers Early Learning sample site. Little Explorers is a made-up business.
// Photos live in public/images/examples/little-explorers. Replace a file with one of the same name to swap a photo.

export const BASE = "/examples/little-explorers";
export const IMG = "/images/examples/little-explorers";

export const NAV: [string, string][] = [
  ["", "Home"],
  ["/our-centre", "Our Centre"],
  ["/programmes", "Programmes"],
  ["/for-families", "For Families"],
  ["/news", "News"],
  ["/enrol", "Enrol"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export const CONTACT = {
  phone: "07 000 0000",
  email: "hello@littleexplorers.example",
  address: ["45 Riverbank Road", "Tauranga"],
  hours: "Mon to Fri, 7:30am to 5:30pm",
};

// Colours used across the site
export const C = {
  navy: "#1C2C5B",
  teal: "#0F6E6A",
  blue: "#3BA7E0",
  yellow: "#FFC93C",
  orange: "#F7931E",
  green: "#8CC63F",
  pink: "#F49AC2",
  mint: "#DDF3EE",
};

export const programmes: { name: string; ages: string; icon: "sprout" | "butterfly" | "rainbow" | "tree"; bg: string; text: string }[] = [
  { name: "Infants", ages: "0 to 2 years", icon: "sprout", bg: "#FCD9DF", text: "Calm, cosy rooms and key teachers who get to know your baby's routines." },
  { name: "Toddlers", ages: "2 to 3 years", icon: "butterfly", bg: "#FFE9A8", text: "Busy, hands-on play that builds words, friendships and confidence." },
  { name: "Preschool", ages: "3 to 5 years", icon: "rainbow", bg: "#CDEAF8", text: "Projects led by children's own questions, with plenty of time outside." },
  { name: "School Readiness", ages: "4 to 5 years", icon: "tree", bg: "#DDF0C4", text: "Small-group sessions and school visits for a confident start." },
];

export const news: { title: string; date: string; img: string; text: string }[] = [
  { title: "Summer Nature Week", date: "2 to 6 February", img: `${IMG}/nature-week.webp`, text: "A week of bug hunts, water play and picnics in the garden." },
  { title: "Birthday Celebrations", date: "All month", img: `${IMG}/birthdays.webp`, text: "We celebrate every birthday with a song, a crown and a special job for the day." },
  { title: "Whānau Open Day", date: "Saturday 28 February", img: `${IMG}/whanau-day.webp`, text: "Come and play, meet the teachers and see the children's leaf printing." },
];

/** Organic blob shapes for framing photos. */
export const BLOB = {
  a: "rounded-[58%_42%_48%_52%/52%_46%_54%_48%]",
  b: "rounded-[42%_58%_55%_45%/48%_55%_45%_52%]",
  c: "rounded-[50%_50%_40%_60%/60%_45%_55%_40%]",
};

// Cheryl's price rules for the Site Starter quote. All prices are NZ dollars.
// Shed30 is not GST registered, so no GST is added. Change a number here and the quote updates everywhere.

export const PRICES = {
  starterSite: 500, // one template, up to 4 pages: Home, About, Services, Contact
  extraPage: 50, // each extra page of text and images
  gallery: 100, // gallery or portfolio page with filters
  requestForm: 75, // quote or booking request form that sends to email
  logoDesign: 150, // simple logo designed by Cheryl
  bannerDesign: 50, // a page banner image made by Cheryl, for a page without a photo
  connectDomain: 30, // connect a domain the client already owns
  registerDomain: 30, // register a new domain in the client's name (the yearly domain fee is extra, at cost)
  hostingSetup: 0, // set up hosting on Netlify
  carePlanMonthly: 25, // optional: hosting, small updates and checks
  depositRate: 0.5, // deposit paid after Cheryl approves the draft
};

export type QuoteAnswers = {
  extraPages: string[]; // names of extra text-and-image pages
  otherPagesCount: number; // extra pages the client listed themselves
  features: string[]; // ids from FIXED_FEATURES and QUOTED_FEATURES
  otherFeature: string; // anything else they described
  logo: "have" | "text" | "design";
  domain: "have" | "need" | "unsure";
  hosting: "have" | "need" | "unsure";
  carePlan: boolean;
  bannersMade: string[]; // pages where the client asked Cheryl to make the banner
};

export type QuoteLine = {
  label: string;
  amount: number | null; // null means Cheryl will price it after review
  note?: string;
};

export type Quote = {
  lines: QuoteLine[];
  total: number; // fixed-price items only
  hasToConfirm: boolean; // true when some items still need a price
  deposit: number;
  monthly: number;
};

const QUOTED_LABELS: Record<string, string> = {
  shop: "Online shop with payments and stock",
  bookings: "Booking system with a live calendar",
  updates: "News, events or blog you update yourself",
  logins: "Member or client logins",
};

export function buildQuote(a: QuoteAnswers): Quote {
  const lines: QuoteLine[] = [
    {
      label: "Starter site",
      amount: PRICES.starterSite,
      note: "Your chosen design, colours, logo and images. Home, About, Services and Contact pages, mobile-ready, contact form, basic search setup, one round of changes and a handover session.",
    },
  ];

  const pageCount = a.extraPages.length + Math.max(0, Math.floor(a.otherPagesCount || 0));
  if (pageCount > 0) {
    lines.push({
      label: `Extra pages (${pageCount} × $${PRICES.extraPage})`,
      amount: pageCount * PRICES.extraPage,
      note: a.extraPages.length ? a.extraPages.join(", ") : undefined,
    });
  }

  if (a.features.includes("gallery")) lines.push({ label: "Gallery or portfolio page with filters", amount: PRICES.gallery });
  if (a.features.includes("requestForm")) lines.push({ label: "Quote or booking request form", amount: PRICES.requestForm });

  if (a.bannersMade.length > 0)
    lines.push({
      label: `Page banners made for you (${a.bannersMade.length} × $${PRICES.bannerDesign})`,
      amount: a.bannersMade.length * PRICES.bannerDesign,
      note: a.bannersMade.join(", "),
    });

  if (a.logo === "design") lines.push({ label: "Logo designed by Cheryl", amount: PRICES.logoDesign });
  if (a.logo === "text") lines.push({ label: "Text logo using your business name", amount: 0 });

  if (a.domain === "have") lines.push({ label: "Connect your existing domain", amount: PRICES.connectDomain });
  if (a.domain === "need")
    lines.push({
      label: "Register a domain in your name",
      amount: PRICES.registerDomain,
      note: "Plus the yearly domain fee, charged at cost (usually $25 to $45 for a .nz or .co.nz).",
    });
  if (a.domain === "unsure") lines.push({ label: "Domain: we'll talk it through", amount: null });

  if (a.hosting === "need" || a.hosting === "unsure")
    lines.push({ label: "Hosting set up on Netlify", amount: PRICES.hostingSetup });
  if (a.hosting === "have")
    lines.push({ label: "Set up on your existing hosting", amount: null, note: "Depends on your hosting, so Cheryl will confirm." });

  for (const id of a.features) {
    if (QUOTED_LABELS[id]) lines.push({ label: QUOTED_LABELS[id], amount: null });
  }
  if (a.otherFeature.trim()) lines.push({ label: `Something else: ${a.otherFeature.trim()}`, amount: null });

  const total = lines.reduce((sum, l) => sum + (l.amount ?? 0), 0);
  const hasToConfirm = lines.some((l) => l.amount === null);

  return {
    lines,
    total,
    hasToConfirm,
    deposit: Math.round(total * PRICES.depositRate),
    monthly: a.carePlan ? PRICES.carePlanMonthly : 0,
  };
}

export function money(n: number) {
  return n === 0 ? "Included" : `$${n.toLocaleString("en-NZ")}`;
}

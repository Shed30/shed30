// Sample websites for the Examples page.
// Every business here is made up. They show the kind of site Shed30 can build.
// When real projects are finished, add them to this list with `sample: false`.

export type Category = "Trades" | "Retail" | "Tourism and property" | "Health and education" | "Professional and creative";

export type Sample = {
  slug: string;
  sample: boolean;
  brand: string; // the made-up business name
  title: string; // what it is
  category: Category;
  image: string; // home page screenshot in public/images/examples
  site?: string; // link to the full sample site, once it's built
  note: string; // handwritten note on the card
  summary: string; // one line on the card
  brief: string; // the problem it solves
  features: string[];
  tools: string[];
  ai: string; // where AI helped
  goodFor: string;
};

export const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Trades",
  "Retail",
  "Tourism and property",
  "Health and education",
  "Professional and creative",
];

export const samples: Sample[] = [
  {
    slug: "ridgeview-builders",
    sample: true,
    brand: "Ridgeview Builders",
    title: "Builder's website with quote requests",
    category: "Trades",
    site: "/examples/ridgeview-builders",
    image: "/images/examples/ridgeview-builders.webp",
    note: "quotes come in with photos attached",
    summary: "A bold site for a building company, with past projects and a quote form.",
    brief:
      "A growing building company was winning work by word of mouth but had nothing to show new clients. Quote requests came by text with no details.",
    features: [
      "Project gallery with before and after photos",
      "Quote form that asks for the job type, budget and photos",
      "Services for new builds, renovations and extensions",
      "Reviews from past clients",
    ],
    tools: ["Next.js", "Tailwind CSS", "Netlify Forms", "Image optimisation"],
    ai: "Drafting service pages from the owner's voice notes, then edited together.",
    goodFor: "Builders, trades, renovators and contractors.",
  },
  {
    slug: "flower-room",
    sample: true,
    brand: "The Flower Room",
    title: "Florist website with online orders",
    category: "Retail",
    site: "/examples/flower-room",
    image: "/images/examples/flower-room.webp",
    note: "orders for the week, not just today",
    summary: "A soft, elegant site for a florist with online orders and wedding enquiries.",
    brief:
      "A florist took every order by phone and missed calls while serving customers. Wedding couples wanted to see past work before getting in touch.",
    features: [
      "Shop with delivery dates and gift notes",
      "Weddings and events gallery",
      "Enquiry form for events",
      "Seasonal flowers page the owner updates",
    ],
    tools: ["Next.js", "Tailwind CSS", "Online payments", "Image optimisation"],
    ai: "Writing product descriptions for each arrangement and care tips for customers.",
    goodFor: "Florists, gift shops and event stylists.",
  },
  {
    slug: "tui-ridge-retreat",
    sample: true,
    brand: "Tui Ridge Retreat",
    title: "Accommodation website with bookings",
    category: "Tourism and property",
    site: "/examples/tui-ridge",
    image: "/images/examples/tui-ridge-retreat.webp",
    note: "the view sells the room",
    summary: "A boutique lodge site that lets guests check dates and book direct.",
    brief:
      "A small lodge paid high commission to booking platforms on every stay. They wanted more guests to book direct.",
    features: [
      "Photo slideshow of the lodge and views",
      "Availability calendar and direct booking",
      "Rooms, rates and what's included",
      "Local activities guide",
    ],
    tools: ["Next.js", "Tailwind CSS", "Booking calendar", "Online payments"],
    ai: "Drafting the local activities guide and room descriptions, checked by the owners.",
    goodFor: "Lodges, B&Bs, holiday homes and glamping.",
  },
  {
    slug: "little-explorers",
    sample: true,
    brand: "Little Explorers Early Learning",
    title: "Early learning centre website",
    category: "Health and education",
    site: "/examples/little-explorers",
    image: "/images/examples/little-explorers.webp",
    note: "parents decide in the first ten seconds",
    summary: "A bright, friendly site for an early learning centre with online enrolment.",
    brief:
      "An early learning centre had a long waiting list form on paper. Parents couldn't see what a day at the centre looked like before visiting.",
    features: [
      "Programmes for each age group",
      "A day at the centre, in photos",
      "Online enrolment and visit booking",
      "Parent notices page",
    ],
    tools: ["Next.js", "Tailwind CSS", "Online forms", "Accessibility checks"],
    ai: "Turning the centre's philosophy document into plain, warm language for parents.",
    goodFor: "Early learning centres, kindergartens and schools.",
  },
  {
    slug: "balance-wellness",
    sample: true,
    brand: "Balance Health & Wellness",
    title: "Wellness studio website",
    category: "Health and education",
    site: "/examples/balance-wellness",
    image: "/images/examples/balance-wellness.webp",
    note: "calm from the first click",
    summary: "A calm site for a wellness studio with classes and treatment bookings.",
    brief:
      "A wellness studio ran its classes from a spreadsheet and Facebook posts. New clients didn't know where to start.",
    features: [
      "Class timetable and booking",
      "Treatments with prices and practitioners",
      "Beginner's guide to the studio",
      "Gift vouchers",
    ],
    tools: ["Next.js", "Tailwind CSS", "Booking system", "Online payments"],
    ai: "Writing class descriptions and a beginner's guide, edited by the practitioners.",
    goodFor: "Yoga studios, massage therapists, physios and gyms.",
  },
  {
    slug: "metro-auto-care",
    sample: true,
    brand: "Metro Auto Care",
    title: "Mechanic website with service bookings",
    category: "Trades",
    site: "/examples/metro-auto-care",
    image: "/images/examples/metro-auto-care.webp",
    note: "book a WOF at 10pm",
    summary: "A strong, simple site for a mechanic with online WOF and service bookings.",
    brief:
      "A busy workshop's phone rang all day with booking requests. Customers wanted to book a WOF or service after hours.",
    features: [
      "Online booking for WOF, servicing and repairs",
      "Services and price guide",
      "Reminder emails when a WOF is due",
      "Reviews and warranty information",
    ],
    tools: ["Next.js", "Tailwind CSS", "Booking system", "Email reminders"],
    ai: "Writing plain-language explanations of common repairs for customers.",
    goodFor: "Mechanics, tyre shops and auto electricians.",
  },
  {
    slug: "anna-reed-photography",
    sample: true,
    brand: "Anna Reed Photography",
    title: "Photographer's portfolio",
    category: "Professional and creative",
    site: "/examples/anna-reed-photography",
    image: "/images/examples/anna-reed-photography.webp",
    note: "the work does the talking",
    summary: "A portfolio site for a photographer with galleries and bookings.",
    brief:
      "A photographer relied on Instagram, which cropped her work and hid her prices. Clients wanted to see full galleries and book a session.",
    features: [
      "Full-screen galleries by type of work",
      "Booking enquiry with session types",
      "Prints for sale",
      "About page with her story",
    ],
    tools: ["Next.js", "Tailwind CSS", "Image optimisation", "Online forms"],
    ai: "Alt text for every photo and help writing the about page.",
    goodFor: "Photographers, artists and other creatives.",
  },
  {
    slug: "harbourpoint-accounting",
    sample: true,
    brand: "HarbourPoint Accounting",
    title: "Accounting firm website",
    category: "Professional and creative",
    site: "/examples/harbourpoint-accounting",
    image: "/images/examples/harbourpoint-accounting.webp",
    note: "trust before the first meeting",
    summary: "A clean, trustworthy site for a small accounting practice.",
    brief:
      "A small accounting practice wanted to attract growing local businesses, not just do annual tax returns. Their old site hadn't changed in years.",
    features: [
      "Services for small businesses and sole traders",
      "Plain-language resources and guides",
      "Client portal link",
      "Book a free first chat",
    ],
    tools: ["Next.js", "Tailwind CSS", "Online forms", "SEO setup"],
    ai: "Drafting the resource guides from the team's notes, reviewed by the accountants.",
    goodFor: "Accountants, lawyers, advisers and consultants.",
  },
  {
    slug: "makers-shed",
    sample: true,
    brand: "The Maker's Shed",
    title: "Maker's shop and workshops",
    category: "Retail",
    site: "/examples/makers-shed",
    image: "/images/examples/makers-shed.webp",
    note: "every mug has a story",
    summary: "A warm, hand-made feel site selling local crafts and workshop places.",
    brief:
      "A collective of local makers sold at markets and wanted somewhere online to sell between markets and fill their workshops.",
    features: [
      "Shop with stock levels for each maker",
      "Workshop bookings",
      "Meet the makers pages",
      "Market dates",
    ],
    tools: ["Next.js", "Tailwind CSS", "Online payments", "Booking system"],
    ai: "Writing maker profiles from short interviews, checked by each maker.",
    goodFor: "Craft collectives, galleries, makers and markets.",
  },
  {
    slug: "greenscape-landscaping",
    sample: true,
    brand: "GreenScape Landscaping",
    title: "Landscaper website",
    category: "Trades",
    site: "/examples/greenscape-landscaping",
    image: "/images/examples/greenscape-landscaping.webp",
    note: "show the garden, not the tools",
    summary: "A lush, photo-led site for a landscaping business with quote requests.",
    brief:
      "A landscaping company did beautiful work but their site had no photos of it. Most enquiries were the wrong size of job.",
    features: [
      "Project gallery by type of garden",
      "Design, build and maintain services",
      "Quote form that asks for size and budget",
      "Seasonal garden tips",
    ],
    tools: ["Next.js", "Tailwind CSS", "Netlify Forms", "Image optimisation"],
    ai: "Writing seasonal garden tips and project write-ups from the owner's notes.",
    goodFor: "Landscapers, arborists, gardeners and pool builders.",
  },
  {
    slug: "pixel-forge",
    sample: true,
    brand: "Pixel Forge Creative Media",
    title: "Creative agency website",
    category: "Professional and creative",
    site: "/examples/pixel-forge",
    image: "/images/examples/pixel-forge.webp",
    note: "the showreel goes first",
    summary: "A bold, dark site for a video and design studio with a showreel.",
    brief:
      "A small creative studio needed a site that showed their video work at its best and explained what they do for community groups as well as businesses.",
    features: [
      "Showreel on the front page",
      "Case studies with video",
      "Services and packages",
      "Project enquiry form",
    ],
    tools: ["Next.js", "Tailwind CSS", "Video hosting", "Online forms"],
    ai: "Drafting case study write-ups from project briefs.",
    goodFor: "Agencies, videographers, designers and event crews.",
  },
  {
    slug: "coastal-realty",
    sample: true,
    brand: "Coastal Realty",
    title: "Real estate agency website",
    category: "Tourism and property",
    site: "/examples/coastal-realty",
    image: "/images/examples/coastal-realty.webp",
    note: "buy, sell or rent in one click",
    summary: "A coastal real estate site with listings and appraisal requests.",
    brief:
      "A local agency's listings were only on the big property sites. They wanted their own site to build their name and get appraisal requests.",
    features: [
      "Listings for sale and rent with search",
      "Free appraisal request",
      "Agent profiles",
      "Local area guides",
    ],
    tools: ["Next.js", "Tailwind CSS", "Database", "Search and filters"],
    ai: "Writing local area guides and first drafts of listing descriptions.",
    goodFor: "Real estate agents and property managers.",
  },
];

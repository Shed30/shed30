// A rough preview of the client's website, built from their Site Starter answers.
// It's drawn with code, not AI, so it's free, instant, and only shows what Shed30 can deliver.
// Sizes are in em, so the whole preview scales with the font size set on the wrapper ("small" or "large").

import type { Palette } from "@/lib/site-starter/options";

export type Service = { name: string; text: string };

// The picture at the top of a page: a photo, a banner Cheryl will make, or nothing.
export type Banner = { src?: string; make?: boolean };

export type Contact = { phone: string; email: string; address: string; hours: string };

export type PreviewProps = {
  template: string;
  palette: Palette;
  business: string;
  whatYouDo: string;
  mainAction: string;
  headline: string;
  aboutText: string;
  services: Service[];
  contact: Contact;
  pageTexts: Record<string, string>;
  logoUrl?: string;
  photos: string[]; // every photo, in the client's order (used for galleries)
  banners?: Record<string, Banner>; // the picture chosen for each page
  pages: string[]; // menu items, in order
  page?: string; // which page to show, defaults to Home
  domain: string;
  size?: "small" | "large";
};

const BUTTONS: Record<string, string> = {
  "Phone or email me": "Get in touch",
  "Ask for a quote": "Get a quote",
  "Make a booking": "Book now",
  "Buy something": "Shop now",
  "Visit my shop or location": "Find us",
  "Find out about what I do": "Learn more",
};

// Pages for features Cheryl prices after review. The preview shows a placeholder for these.
const QUOTED_PAGES = ["Shop", "Book", "News"];

// Heading font for each design, used on the inner pages.
const TITLE_FONT: Record<string, string> = {
  "ridgeview-builders": "font-display font-extrabold uppercase",
  "flower-room": "font-serif italic",
  "tui-ridge": "font-serif font-semibold",
  "balance-wellness": "font-serif",
  "harbourpoint-accounting": "font-display font-extrabold",
  "anna-reed-photography": "font-serif",
};

const ROUND_BUTTONS = ["flower-room", "balance-wellness"];

function firstSentence(text: string, fallback: string, max = 110) {
  const clean = text.trim().replace(/\s+/g, " ");
  if (!clean) return fallback;
  const first = clean.split(/(?<=[.!?])\s/)[0];
  return first.length > max ? `${first.slice(0, max - 3).trimEnd()}…` : first;
}

function shorten(text: string, max: number) {
  const clean = text.trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

function webAddress(domain: string, business: string) {
  if (domain.trim()) return domain.trim().replace(/^https?:\/\//, "");
  const slug = business
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // ō becomes o
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 24);
  return `${slug || "yourbusiness"}.co.nz`;
}

export default function SitePreview(p: PreviewProps) {
  const c = p.palette;
  const name = p.business.trim() || "Your business";
  const heading = p.headline.trim() || name;
  const line = firstSentence(p.whatYouDo, "A short line about what you do will go here.");
  const button = BUTTONS[p.mainAction] ?? "Get in touch";
  const homeBanner = p.banners ? p.banners.Home : { src: p.photos[0] };
  const hero = homeBanner?.src ?? null;
  const heroMake = Boolean(homeBanner?.make);
  const nav = p.pages.length > 6 ? [...p.pages.slice(0, 5), "More"] : p.pages;
  const current = p.page ?? "Home";
  const titleFont = TITLE_FONT[p.template] ?? "font-display font-extrabold";
  const round = ROUND_BUTTONS.includes(p.template);

  // font sets the family and weight, size sets the text size, for the text logo.
  const Logo = ({
    light,
    font = "font-display font-extrabold",
    size = "text-[1.15em]",
  }: {
    light?: boolean;
    font?: string;
    size?: string;
  }) =>
    p.logoUrl ? (
      <img src={p.logoUrl} alt="" className="block h-[2.2em] w-auto max-w-[9em] object-contain" />
    ) : (
      <span className={`${font} ${size} leading-none`} style={{ color: light ? "#fff" : c.main }}>
        {name}
      </span>
    );

  const Nav = ({ light, center }: { light?: boolean; center?: boolean }) => (
    <span className={`flex flex-wrap gap-x-[1em] gap-y-[0.2em] text-[0.8em] ${center ? "justify-center" : ""}`}>
      {nav.map((n) => (
        <span
          key={n}
          className={n === current ? "font-bold underline underline-offset-[0.3em]" : ""}
          style={{ color: light ? "rgba(255,255,255,0.9)" : c.text }}
        >
          {n}
        </span>
      ))}
    </span>
  );

  const Button = ({ text = button }: { text?: string }) => (
    <span
      className={`inline-block px-[1.1em] py-[0.5em] text-[0.85em] font-bold text-white ${round ? "rounded-full" : "rounded-[0.3em]"}`}
      style={{ background: c.accent }}
    >
      {text}
    </span>
  );

  // src: leave it out to use the home page picture. Pass null to show an empty "Your photo here" box.
  // label: show text when there's no photo. Off where text sits on top of the photo.
  // make: a banner Cheryl will design, shown as a labelled placeholder.
  const Photo = ({
    className = "",
    src,
    label = true,
    make,
  }: {
    className?: string;
    src?: string | null;
    label?: boolean;
    make?: boolean;
  }) => {
    const useHome = src === undefined;
    const img = useHome ? hero : src;
    const made = useHome ? heroMake : Boolean(make);
    return img ? (
      <img src={img} alt="" className={`block object-cover ${className}`} />
    ) : (
      <span
        className={`flex p-[0.6em] text-[0.75em] font-semibold text-white/90 ${made ? "items-end justify-end" : "items-center justify-center"} ${className}`}
        style={{
          background: made
            ? `repeating-linear-gradient(135deg, ${c.main} 0 1.2em, ${c.accent} 1.2em 2.4em)`
            : `linear-gradient(135deg, ${c.accent}, ${c.main})`,
        }}
      >
        {made ? <span className="rounded-[0.3em] bg-black/45 px-[0.5em] py-[0.2em]">Banner made for you</span> : label ? "Your photo here" : ""}
      </span>
    );
  };

  // Header used on the inner pages for each design.
  function Header() {
    switch (p.template) {
      case "ridgeview-builders":
        return (
          <div className="flex items-center justify-between gap-[1em] px-[1.2em] py-[0.8em]" style={{ background: c.main }}>
            <Logo light />
            <Nav light />
          </div>
        );
      case "flower-room":
      case "anna-reed-photography":
        return (
          <div className="flex flex-col items-center gap-[0.5em] px-[1.2em] pt-[1em] pb-[0.8em]">
            <Logo font="font-script font-normal" size="text-[1.8em]" />
            <Nav center />
          </div>
        );
      case "tui-ridge":
        return (
          <div className="flex items-center justify-between gap-[1em] px-[1.2em] py-[0.9em]" style={{ background: c.main }}>
            <Logo light font="font-serif font-semibold" />
            <Nav light />
          </div>
        );
      case "balance-wellness":
        return (
          <div className="flex items-center justify-between gap-[1em] px-[1.4em] py-[1em]">
            <Logo font="font-serif font-normal italic" />
            <Nav />
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-between gap-[1em] border-b border-black/10 bg-white px-[1.2em] py-[0.8em]">
            <Logo />
            <Nav />
          </div>
        );
    }
  }

  // Page title for inner pages. With a picture chosen for the page, the title sits on a banner.
  function Title({ text }: { text: string }) {
    const b = p.banners?.[text];
    if (b && (b.src || b.make)) {
      return (
        <div className="relative">
          <Photo src={b.src ?? null} make={b.make} label={false} className="h-[8em] w-full" />
          <div className={`absolute inset-0 flex items-center px-[1.6em] ${b.src ? "bg-black/40" : ""}`}>
            <span className={`${titleFont} block text-[1.6em] leading-tight text-white`}>{text}</span>
          </div>
        </div>
      );
    }
    const solid = p.template === "ridgeview-builders" || p.template === "harbourpoint-accounting";
    return solid ? (
      <div className="px-[1.6em] py-[1.2em]" style={{ background: c.accent }}>
        <span className={`${titleFont} block text-[1.5em] leading-tight text-white`}>{text}</span>
      </div>
    ) : (
      <div className="px-[1.6em] pt-[1.2em] pb-[0.4em] text-center">
        <span className={`${titleFont} block text-[1.6em] leading-tight`} style={{ color: c.main }}>
          {text}
        </span>
        <span className="mx-auto mt-[0.4em] block h-[0.15em] w-[3em]" style={{ background: c.accent }} />
      </div>
    );
  }

  function Body({ text, placeholder }: { text: string; placeholder: string }) {
    const words = text.trim();
    return (
      <span className="block text-[0.88em] leading-relaxed whitespace-pre-line" style={{ color: c.text, opacity: words ? 1 : 0.6 }}>
        {words ? shorten(words, 420) : placeholder}
      </span>
    );
  }

  function homePage() {
    switch (p.template) {
      // Bold trades look: dark header, photo banner with a strong heading
      case "ridgeview-builders":
        return (
          <>
            <Header />
            <div className="relative">
              <Photo className="h-[15em] w-full" label={false} />
              <div className="absolute inset-0 flex flex-col justify-center gap-[0.6em] bg-black/45 px-[1.6em]">
                <span className="max-w-[14em] font-display text-[1.7em] leading-[1.05] font-extrabold text-white uppercase">{heading}</span>
                <span className="max-w-[26em] text-[0.9em] leading-snug text-white/90">{line}</span>
                <span>
                  <Button />
                </span>
              </div>
            </div>
          </>
        );

      // Soft retail look: centred script name, text beside a rounded photo
      case "flower-room":
        return (
          <>
            <Header />
            <div className="grid grid-cols-[1.5fr_1fr] items-center gap-[1.2em] px-[1.6em] pt-[0.6em] pb-[1.6em]">
              <div className="flex flex-col gap-[0.6em]">
                <span className="font-serif text-[1.5em] leading-tight italic" style={{ color: c.main }}>
                  {heading}
                </span>
                <span className="text-[0.9em] leading-snug" style={{ color: c.text }}>
                  {line}
                </span>
                <span>
                  <Button />
                </span>
              </div>
              <Photo className="aspect-[5/6] w-full rounded-t-[50%] rounded-b-[1em]" />
            </div>
          </>
        );

      // Outdoorsy tourism look: full photo with menu and heading over it
      case "tui-ridge":
        return (
          <div className="relative">
            <Photo className="h-[19em] w-full" label={false} />
            <div className="absolute inset-0 flex flex-col bg-gradient-to-b from-black/50 via-black/20 to-black/50">
              <div className="flex items-center justify-between gap-[1em] px-[1.2em] py-[0.9em]">
                <Logo light font="font-serif font-semibold" />
                <Nav light />
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-[0.6em] px-[1.6em] text-center">
                <span className="font-serif text-[1.9em] leading-tight font-semibold text-white">{heading}</span>
                <span className="max-w-[26em] text-[0.9em] leading-snug text-white/90">{line}</span>
                <span>
                  <Button />
                </span>
              </div>
            </div>
          </div>
        );

      // Gentle wellness look: lots of space, round button, photo in a soft shape
      case "balance-wellness":
        return (
          <>
            <Header />
            <div className="grid grid-cols-[1.5fr_1fr] items-center gap-[1.4em] px-[1.8em] pt-[0.8em] pb-[2em]">
              <div className="flex flex-col gap-[0.7em]">
                <span className="font-serif text-[1.6em] leading-tight" style={{ color: c.main }}>
                  {heading}
                </span>
                <span className="text-[0.9em] leading-relaxed" style={{ color: c.text }}>
                  {line}
                </span>
                <span>
                  <Button />
                </span>
              </div>
              <Photo className="aspect-square w-full rounded-[42%_58%_55%_45%/50%_42%_58%_50%]" />
            </div>
          </>
        );

      // Clean professional look: white header, colour block beside the photo
      case "harbourpoint-accounting":
        return (
          <>
            <Header />
            <div className="grid grid-cols-2">
              <div className="flex flex-col justify-center gap-[0.6em] px-[1.6em] py-[2em]" style={{ background: c.main }}>
                <span className="font-display text-[1.45em] leading-tight font-extrabold text-white">{heading}</span>
                <span className="text-[0.88em] leading-snug text-white/85">{line}</span>
                <span>
                  <Button />
                </span>
              </div>
              <Photo className="h-full min-h-[13em] w-full" />
            </div>
          </>
        );

      // Minimal creative look: small header, big photo, a strip of more photos
      default:
        return (
          <>
            <Header />
            <div className="px-[1.2em]">
              <Photo className="h-[13em] w-full" />
            </div>
            <div className="flex flex-col items-center gap-[0.5em] px-[1.6em] pt-[1em] pb-[0.6em] text-center">
              {p.headline.trim() && (
                <span className="font-serif text-[1.4em] leading-tight" style={{ color: c.main }}>
                  {heading}
                </span>
              )}
              <span className="max-w-[28em] text-[0.9em] leading-snug" style={{ color: c.text }}>
                {line}
              </span>
              <Button />
            </div>
            <div className="grid grid-cols-3 gap-[0.5em] px-[1.2em] pt-[0.6em] pb-[1.2em]">
              {[1, 2, 3].map((i) => (
                <Photo key={i} src={p.photos[i] ?? null} className="aspect-square w-full" />
              ))}
            </div>
          </>
        );
    }
  }

  function aboutPage() {
    return (
      <>
        <Header />
        <Title text="About" />
        <div className="max-w-[40em] px-[1.6em] pt-[1em] pb-[1.6em]">
          <Body text={p.aboutText || p.whatYouDo} placeholder="Your story goes here: how you started, what you care about and why customers choose you." />
        </div>
      </>
    );
  }

  function servicesPage() {
    const filled = p.services.filter((s) => s.name.trim());
    const list = filled.length
      ? filled.slice(0, 6)
      : [1, 2, 3].map((i) => ({ name: `Service ${i}`, text: "A short description of this service." }));
    return (
      <>
        <Header />
        <Title text="Services" />
        <div className="grid grid-cols-2 gap-[0.8em] px-[1.6em] pt-[1em] pb-[1.6em]">
          {list.map((s, i) => (
            <div key={i} className="rounded-[0.4em] border border-black/10 bg-white px-[1em] py-[0.8em]">
              <span className="block h-[0.25em] w-[2em]" style={{ background: c.accent }} />
              <span className={`${titleFont} mt-[0.5em] block text-[1em] leading-tight normal-case`} style={{ color: c.main }}>
                {s.name}
              </span>
              <span className="mt-[0.3em] block text-[0.8em] leading-snug" style={{ color: c.text, opacity: filled.length ? 1 : 0.6 }}>
                {shorten(s.text || "A short description of this service.", 120)}
              </span>
            </div>
          ))}
        </div>
      </>
    );
  }

  function contactPage() {
    const rows = [
      ["Phone", p.contact.phone],
      ["Email", p.contact.email],
      ["Address", p.contact.address],
      ["Hours", p.contact.hours],
    ].filter(([, v]) => v.trim());
    return (
      <>
        <Header />
        <Title text="Contact" />
        <div className="grid grid-cols-2 gap-[1.4em] px-[1.6em] pt-[1em] pb-[1.6em]">
          <div className="flex flex-col gap-[0.5em] text-[0.85em]" style={{ color: c.text }}>
            {rows.length ? (
              rows.map(([k, v]) => (
                <span key={k} className="block">
                  <strong style={{ color: c.main }}>{k}</strong>
                  <br />
                  {v}
                </span>
              ))
            ) : (
              <span className="opacity-60">Your phone, email, address and opening hours go here.</span>
            )}
          </div>
          <div className="flex flex-col gap-[0.5em]">
            {["Name", "Email", "Message"].map((f) => (
              <span key={f} className="block">
                <span className="block text-[0.75em] font-semibold" style={{ color: c.main }}>
                  {f}
                </span>
                <span className={`block rounded-[0.3em] border border-black/20 bg-white ${f === "Message" ? "h-[4em]" : "h-[1.8em]"}`} />
              </span>
            ))}
            <span>
              <Button text="Send" />
            </span>
          </div>
        </div>
      </>
    );
  }

  function galleryPage() {
    return (
      <>
        <Header />
        <Title text="Gallery" />
        <div className="grid grid-cols-3 gap-[0.5em] px-[1.6em] pt-[1em] pb-[1.6em]">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Photo key={i} src={p.photos[i] ?? null} className="aspect-square w-full rounded-[0.3em]" />
          ))}
        </div>
      </>
    );
  }

  function otherPage(title: string) {
    const quoted = QUOTED_PAGES.includes(title);
    return (
      <>
        <Header />
        <Title text={title} />
        <div className="max-w-[40em] px-[1.6em] pt-[1em] pb-[1.6em]">
          <Body
            text={quoted ? "" : (p.pageTexts[title] ?? "")}
            placeholder={quoted ? "Cheryl will design this page with you once she knows what you need." : `Your words for the ${title} page go here.`}
          />
        </div>
      </>
    );
  }

  let page: React.ReactNode;
  if (current === "Home") page = homePage();
  else if (current === "About") page = aboutPage();
  else if (current === "Services") page = servicesPage();
  else if (current === "Contact") page = contactPage();
  else if (current === "Gallery") page = galleryPage();
  else page = otherPage(current);

  return (
    <figure className={`m-0 ${p.size === "large" ? "text-[15px]" : "text-[10px]"}`}>
      <div aria-hidden="true" className="overflow-hidden rounded-[0.8em] border border-black/15 bg-white shadow-md">
        {/* Browser bar */}
        <div className="flex items-center gap-[0.8em] bg-[#E9EBED] px-[0.9em] py-[0.55em]">
          <span className="flex gap-[0.35em]">
            <span className="h-[0.7em] w-[0.7em] rounded-full bg-[#E36A5D]" />
            <span className="h-[0.7em] w-[0.7em] rounded-full bg-[#E8B54A]" />
            <span className="h-[0.7em] w-[0.7em] rounded-full bg-[#6BBF59]" />
          </span>
          <span className="flex-1 truncate rounded-[0.4em] bg-white px-[0.8em] py-[0.15em] text-[0.8em] text-[#555]">
            {webAddress(p.domain, name)}
            {current === "Home" ? "" : `/${current.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          </span>
        </div>
        {/* Page */}
        <div className="font-body" style={{ background: c.background, color: c.text }}>
          {page}
          <div className="px-[1.2em] py-[0.7em] text-[0.7em]" style={{ background: c.main, color: "rgba(255,255,255,0.8)" }}>
            {name} · Contact · Privacy
          </div>
        </div>
      </div>
      <figcaption className="mt-2 font-hand text-[19px] leading-tight text-muted">
        Rough preview. Cheryl will polish the design and wording.
      </figcaption>
    </figure>
  );
}

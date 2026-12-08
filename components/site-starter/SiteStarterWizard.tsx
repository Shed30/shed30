"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  EXTRA_PAGE_IDEAS,
  FIXED_FEATURES,
  INCLUDED_PAGES,
  MAIN_ACTIONS,
  MAX_IMAGES,
  PALETTES,
  QUOTED_FEATURES,
  TEMPLATES,
} from "@/lib/site-starter/options";
import { PRICES, buildQuote, money, type Quote } from "@/lib/site-starter/pricing";
import { shrinkImage } from "@/lib/site-starter/shrinkImage";
import SitePreview, { type Banner, type Service } from "./SitePreview";
import PrivacyText from "@/components/PrivacyText";

type Answers = {
  name: string;
  email: string;
  phone: string;
  business: string;
  location: string;
  whatYouDo: string;
  customers: string;
  mainAction: string;
  sitesYouLike: string;
  template: string;
  palette: string;
  brandColours: string;
  logo: "have" | "text" | "design";
  logoNotes: string;
  domain: "have" | "need" | "unsure";
  domainName: string;
  hosting: "have" | "need" | "unsure";
  carePlan: boolean;
  extraPages: string[];
  otherPagesCount: number;
  otherPagesNames: string;
  features: string[];
  otherFeature: string;
  headline: string;
  aboutText: string;
  services: Service[];
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  contactHours: string;
  pageTexts: Record<string, string>;
  imageRights: boolean;
  imageNotes: string;
  // Picture choice for each page: "" lets the wizard choose, "make" asks Cheryl to make one,
  // "none" leaves the page without one, anything else is a photo id.
  pagePictures: Record<string, string>;
  consent: boolean;
};

// A photo the client has added. The id keeps page choices pointing at the right photo when the order changes.
type Pic = { id: string; file: File };

// What each page ends up showing.
type PagePick = { kind: "photo"; id: string } | { kind: "make" } | { kind: "none" };

const EMPTY: Answers = {
  name: "",
  email: "",
  phone: "",
  business: "",
  location: "",
  whatYouDo: "",
  customers: "",
  mainAction: "",
  sitesYouLike: "",
  template: "",
  palette: "",
  brandColours: "",
  logo: "text",
  logoNotes: "",
  domain: "unsure",
  domainName: "",
  hosting: "need",
  carePlan: false,
  extraPages: [],
  otherPagesCount: 0,
  otherPagesNames: "",
  features: [],
  otherFeature: "",
  headline: "",
  aboutText: "",
  services: [
    { name: "", text: "" },
    { name: "", text: "" },
    { name: "", text: "" },
  ],
  contactPhone: "",
  contactEmail: "",
  contactAddress: "",
  contactHours: "",
  pageTexts: {},
  imageRights: false,
  imageNotes: "",
  pagePictures: {},
  consent: false,
};

const STORAGE_KEY = "shed30-site-starter";
const MAX_UPLOAD_BYTES = 7_500_000; // Netlify Forms limit is 8 MB per submission
const MAX_DOC_BYTES = 2_000_000; // documents with their words, such as a brochure or Word file
const MAX_PHOTO_BYTES = 20_000_000; // photos bigger than this are refused before shrinking
const SMALL_PHOTO_PX = 1000; // photos narrower than this may look blurry as a banner
const MAX_SERVICES = 8;

const STEPS = [
  "About you",
  "Your business",
  "Pick a design",
  "Colours",
  "Logo",
  "Domain and hosting",
  "Pages and features",
  "Your words",
  "Photos",
  "Check and send",
] as const;

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "box-border w-full rounded-md border border-[#AEB6BA] bg-white px-3.5 py-3 font-body text-base md:text-lg";
const label = "text-base font-semibold text-navy";
const hint = "m-0 text-[15px] leading-snug text-muted";
const optional = <span className="font-normal text-muted">(optional)</span>;

function Field({
  id,
  text,
  children,
  note,
}: {
  id: string;
  text: React.ReactNode;
  children: React.ReactNode;
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={label}>
        {text}
      </label>
      {note && <p className={hint}>{note}</p>}
      {children}
    </div>
  );
}

function Choice({
  name,
  value,
  checked,
  onChange,
  title,
  text,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  text?: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-md border bg-white px-4 py-3 ${
        checked ? "border-teal ring-2 ring-teal/40" : "border-[#AEB6BA]"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="mt-1.5 accent-teal"
      />
      <span>
        <span className="block font-semibold text-navy">{title}</span>
        {text && <span className="block text-[15px] leading-snug text-muted">{text}</span>}
      </span>
    </label>
  );
}

function Tick({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1.5 h-4 w-4 shrink-0 accent-teal"
      />
      <span>{children}</span>
    </label>
  );
}

function QuoteTable({ quote }: { quote: Quote }) {
  return (
    <div className="flex flex-col gap-3">
      <ul className="m-0 list-none p-0">
        {quote.lines.map((l) => (
          <li key={l.label} className="border-b border-dashed border-dash py-2.5">
            <div className="flex items-start justify-between gap-4">
              <span className="font-semibold text-navy">{l.label}</span>
              <span className="shrink-0 font-display font-bold text-navy">
                {l.amount === null ? (
                  <span className="text-[15px] font-semibold text-brass-dark">To confirm</span>
                ) : (
                  money(l.amount)
                )}
              </span>
            </div>
            {l.note && <p className="m-0 mt-1 text-[15px] leading-snug text-muted">{l.note}</p>}
          </li>
        ))}
      </ul>
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-display text-lg font-extrabold text-navy">
          {quote.hasToConfirm ? "Estimate so far" : "Estimated total"}
        </span>
        <span className="font-display text-2xl font-extrabold text-navy">${quote.total.toLocaleString("en-NZ")}</span>
      </div>
      {quote.hasToConfirm && (
        <p className={hint}>
          Items marked &ldquo;To confirm&rdquo; are priced by Cheryl after she looks at what you need.
        </p>
      )}
      {quote.monthly > 0 && (
        <p className="m-0 text-base">
          Plus the care plan: <strong>${quote.monthly} a month</strong>, starting once the site is live.
        </p>
      )}
      <p className={hint}>
        A {Math.round(PRICES.depositRate * 100)}% deposit is paid only after Cheryl approves your site. Prices are in NZ
        dollars. Shed30 is not GST registered, so no GST is added.
      </p>
    </div>
  );
}

export default function SiteStarterWizard() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(EMPTY);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [images, setImages] = useState<Pic[]>([]);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const closePrivacy = useCallback(() => setShowPrivacy(false), []);
  const picCount = useRef(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [loaded, setLoaded] = useState(false);
  const [contentDoc, setContentDoc] = useState<File | null>(null);
  const [photoNote, setPhotoNote] = useState("");
  const [previewPage, setPreviewPage] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Bring back answers from an earlier visit. Photos can't be kept, so they need adding again.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          step?: number;
          answers?: Partial<Answers>;
        };
        setA({ ...EMPTY, ...parsed.answers, consent: false });
        if (typeof parsed.step === "number") setStep(Math.min(Math.max(parsed.step, 0), STEPS.length - 1));
      }
    } catch {
      // Storage not available. The wizard still works, it just won't remember answers.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || status === "sent") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, answers: a }));
    } catch {
      // Ignore storage errors.
    }
  }, [a, step, loaded, status]);

  // Move keyboard and screen reader focus to the new step's heading.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  // Pages that can have their own banner picture, in menu order.
  const bannerPages = useMemo(
    () => [
      "Home",
      "About",
      "Services",
      ...a.extraPages,
      ...a.otherPagesNames
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      "Contact",
    ],
    [a.extraPages, a.otherPagesNames],
  );

  // Work out the picture for every page. Choices the client made come first. Pages left on
  // "Choose for me" take the next unused photo in order (Contact stays plain unless they pick one).
  const picks = useMemo(() => {
    const ids = new Set(images.map((pic) => pic.id));
    const chosen = new Set(Object.values(a.pagePictures).filter((v) => ids.has(v)));
    const spare = images.map((pic) => pic.id).filter((id) => !chosen.has(id));
    const out: Record<string, PagePick> = {};
    for (const pg of bannerPages) {
      const v = a.pagePictures[pg] ?? "";
      if (v === "make") out[pg] = { kind: "make" };
      else if (v === "none") out[pg] = { kind: "none" };
      else if (ids.has(v)) out[pg] = { kind: "photo", id: v };
      else if (pg !== "Contact" && spare.length) out[pg] = { kind: "photo", id: spare.shift() as string };
      else out[pg] = { kind: "none" };
    }
    return out;
  }, [images, a.pagePictures, bannerPages]);

  const quote = useMemo(
    () =>
      buildQuote({
        extraPages: a.extraPages,
        otherPagesCount: a.otherPagesCount,
        features: a.features,
        otherFeature: a.otherFeature,
        logo: a.logo,
        domain: a.domain,
        hosting: a.hosting,
        carePlan: a.carePlan,
        bannersMade: bannerPages.filter((pg) => picks[pg]?.kind === "make"),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [a, picks],
  );

  // A web address for each photo so it can be shown on screen.
  const photoUrls = useMemo(
    () => Object.fromEntries(images.map((pic) => [pic.id, URL.createObjectURL(pic.file)])) as Record<string, string>,
    [images],
  );
  useEffect(() => () => Object.values(photoUrls).forEach((u) => URL.revokeObjectURL(u)), [photoUrls]);
  const photoNumber = (id: string) => images.findIndex((pic) => pic.id === id) + 1;

  const logoUrl = useMemo(() => (logoFile ? URL.createObjectURL(logoFile) : undefined), [logoFile]);
  useEffect(
    () => () => {
      if (logoUrl) URL.revokeObjectURL(logoUrl);
    },
    [logoUrl],
  );

  // Menu items for the rough preview, from the pages and features they've chosen.
  const previewPages = useMemo(() => {
    const extra = [
      ...a.extraPages,
      ...a.otherPagesNames
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
    ];
    const featurePages = [
      a.features.includes("gallery") ? "Gallery" : "",
      a.features.includes("shop") ? "Shop" : "",
      a.features.includes("bookings") ? "Book" : "",
      a.features.includes("updates") ? "News" : "",
    ].filter(Boolean);
    return ["Home", "About", "Services", ...extra, ...featurePages, "Contact"];
  }, [a.extraPages, a.otherPagesNames, a.features]);

  // Extra text-and-image pages the client has asked for, each with its own words box.
  const wordPages = useMemo(
    () => [
      ...a.extraPages,
      ...a.otherPagesNames
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
    ],
    [a.extraPages, a.otherPagesNames],
  );

  const palette = PALETTES.find((p) => p.id === a.palette);
  const canPreview = Boolean(a.template && palette);

  function preview(size: "small" | "large", page = "Home") {
    if (!palette) return null;
    return (
      <SitePreview
        size={size}
        page={page}
        headline={a.headline}
        aboutText={a.aboutText}
        services={a.services}
        contact={{
          phone: a.contactPhone,
          email: a.contactEmail,
          address: a.contactAddress,
          hours: a.contactHours,
        }}
        pageTexts={a.pageTexts}
        template={a.template}
        palette={palette}
        business={a.business}
        whatYouDo={a.whatYouDo}
        mainAction={a.mainAction}
        logoUrl={a.logo === "have" ? logoUrl : undefined}
        photos={images.map((pic) => photoUrls[pic.id])}
        banners={Object.fromEntries(
          bannerPages.map((pg): [string, Banner] => {
            const pick = picks[pg];
            if (pick?.kind === "photo") return [pg, { src: photoUrls[pick.id] }];
            if (pick?.kind === "make") return [pg, { make: true }];
            return [pg, {}];
          }),
        )}
        pages={previewPages}
        domain={a.domain === "have" ? a.domainName : ""}
      />
    );
  }

  function set<K extends keyof Answers>(key: K, value: Answers[K]) {
    setA((prev) => ({ ...prev, [key]: value }));
  }

  function toggle(key: "extraPages" | "features", value: string, on: boolean) {
    setA((prev) => ({
      ...prev,
      [key]: on ? [...prev[key], value] : prev[key].filter((v) => v !== value),
    }));
  }

  function check(s: number): string {
    const name = STEPS[s];
    if (name === "About you") {
      if (!a.name.trim()) return "Please add your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email.trim())) return "Please add a valid email address.";
      if (!a.business.trim()) return "Please add your business name.";
    }
    if (name === "Your business") {
      if (a.whatYouDo.trim().length < 20) return "Please tell us a bit more about what your business does.";
      if (!a.mainAction) return "Please choose what you most want visitors to do.";
    }
    if (name === "Pick a design" && !a.template) return "Please pick a design to start from.";
    if (name === "Colours" && !a.palette) return "Please pick a colour palette.";
    if (name === "Logo" && a.logo === "have" && !logoFile) return "Please upload your logo, or choose another option.";
    if (name === "Photos" && images.length > 0 && !a.imageRights)
      return "Please confirm you have the right to use these photos.";
    if (name === "Check and send" && !a.consent)
      return "Please tick the box to say you've read how your information is used.";
    return "";
  }

  function next() {
    const problem = check(step);
    setError(problem);
    if (!problem) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function back() {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  }

  // Width of a photo in pixels, so we can warn about ones that may look blurry.
  function photoWidth(file: File): Promise<number> {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        resolve(img.naturalWidth);
        URL.revokeObjectURL(url);
      };
      img.onerror = () => {
        resolve(0);
        URL.revokeObjectURL(url);
      };
      img.src = url;
    });
  }

  async function addImages(files: FileList | null) {
    if (!files) return;
    setBusy(true);
    setError("");
    setPhotoNote("");
    const room = MAX_IMAGES - images.length;
    const all = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const tooBig = all.filter((f) => f.size > MAX_PHOTO_BYTES);
    const picked = all.filter((f) => f.size <= MAX_PHOTO_BYTES).slice(0, room);

    const widths = await Promise.all(picked.map((f) => photoWidth(f)));
    const small = picked.filter((_, i) => widths[i] > 0 && widths[i] < SMALL_PHOTO_PX).map((f) => f.name);
    const shrunk = await Promise.all(picked.map((f) => shrinkImage(f)));
    const added = shrunk.map((file) => {
      picCount.current += 1;
      return { id: `photo-${Date.now()}-${picCount.current}`, file };
    });
    setImages((prev) => [...prev, ...added].slice(0, MAX_IMAGES));

    const problems: string[] = [];
    if (tooBig.length) problems.push(`Too big to add (over 20 MB): ${tooBig.map((f) => f.name).join(", ")}.`);
    if (all.length - tooBig.length > room)
      problems.push(`You can add up to ${MAX_IMAGES} photos. Extra ones weren't added.`);
    setError(problems.join(" "));
    if (small.length)
      setPhotoNote(
        `These are quite small and may look blurry as a large photo: ${small.join(", ")}. They'll still work in a gallery or beside text.`,
      );
    setBusy(false);
  }

  function movePhoto(i: number, by: -1 | 1) {
    setImages((prev) => {
      const j = i + by;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function removePhoto(id: string) {
    setImages((prev) => prev.filter((pic) => pic.id !== id));
    // Any page that was set to this photo goes back to "Choose for me".
    setA((prev) => ({
      ...prev,
      pagePictures: Object.fromEntries(Object.entries(prev.pagePictures).filter(([, v]) => v !== id)),
    }));
  }

  function setPagePicture(page: string, value: string) {
    setA((prev) => ({
      ...prev,
      pagePictures: { ...prev.pagePictures, [page]: value },
    }));
  }

  // Short description of a page's picture, for the review list and the email to Cheryl.
  function describePick(pg: string) {
    const pick = picks[pg];
    if (pick?.kind === "photo") {
      const pic = images.find((x) => x.id === pick.id);
      return `Photo ${photoNumber(pick.id)}${pic ? ` (${pic.file.name})` : ""}`;
    }
    if (pick?.kind === "make") return `Make me one ($${PRICES.bannerDesign})`;
    return "No picture";
  }

  function addDoc(files: FileList | null) {
    const f = files?.[0];
    if (!f) return;
    if (f.size > MAX_DOC_BYTES) {
      setError(
        "That document is over 2 MB. Please save a smaller copy (without photos), or email it to cheryl@shed30.com.",
      );
      return;
    }
    setError("");
    setContentDoc(f);
  }

  function setService(i: number, key: keyof Service, value: string) {
    setA((prev) => ({
      ...prev,
      services: prev.services.map((sv, j) => (j === i ? { ...sv, [key]: value } : sv)),
    }));
  }

  async function addLogo(files: FileList | null) {
    const f = files?.[0];
    if (!f) return;
    if (f.size > 5_000_000) {
      setError("That logo file is over 5 MB. Please choose a smaller copy, or email it to cheryl@shed30.com.");
      return;
    }
    setError("");
    setBusy(true);
    setLogoFile(await shrinkImage(f, 1000));
    setBusy(false);
  }

  async function submit() {
    const problem = check(STEPS.length - 1);
    setError(problem);
    if (problem) return;

    const uploads = [
      ...images.map((pic) => pic.file),
      ...(logoFile && a.logo === "have" ? [logoFile] : []),
      ...(contentDoc ? [contentDoc] : []),
    ];
    const totalBytes = uploads.reduce((sum, f) => sum + f.size, 0);
    if (totalBytes > MAX_UPLOAD_BYTES) {
      setError("Your photos are too large to send together. Please remove one or two and try again.");
      return;
    }

    setStatus("sending");
    const template = TEMPLATES.find((t) => t.id === a.template);
    const quoteText = quote.lines
      .map((l) => `${l.label}: ${l.amount === null ? "to confirm" : money(l.amount)}`)
      .join("\n");

    const fd = new FormData();
    fd.append("form-name", "site-starter");
    fd.append("bot-field", "");
    fd.append("name", a.name);
    fd.append("email", a.email);
    fd.append("phone", a.phone);
    fd.append("business", a.business);
    fd.append("location", a.location);
    fd.append("what-you-do", a.whatYouDo);
    fd.append("customers", a.customers);
    fd.append("main-action", a.mainAction);
    fd.append("sites-you-like", a.sitesYouLike);
    fd.append("template", template ? `${template.name} (${template.site})` : a.template);
    fd.append(
      "palette",
      palette
        ? `${palette.name}: main ${palette.main}, accent ${palette.accent}, background ${palette.background}`
        : a.palette,
    );
    fd.append("brand-colours", a.brandColours);
    fd.append(
      "logo-choice",
      {
        have: "Has a logo (attached)",
        text: "Text logo for now",
        design: "Wants a logo designed",
      }[a.logo],
    );
    fd.append("logo-notes", a.logoNotes);
    fd.append(
      "domain",
      `${{ have: "Has a domain", need: "Needs a domain", unsure: "Not sure" }[a.domain]}${a.domainName ? `: ${a.domainName}` : ""}`,
    );
    fd.append("hosting", { have: "Has hosting", need: "Needs hosting", unsure: "Not sure" }[a.hosting]);
    fd.append("care-plan", a.carePlan ? "Yes" : "No");
    fd.append("extra-pages", [...a.extraPages, a.otherPagesNames.trim()].filter(Boolean).join(", "));
    fd.append("other-pages-count", String(a.otherPagesCount || 0));
    fd.append(
      "features",
      [...FIXED_FEATURES, ...QUOTED_FEATURES]
        .filter((f) => a.features.includes(f.id))
        .map((f) => f.label)
        .join(", "),
    );
    fd.append("other-feature", a.otherFeature);
    fd.append("image-rights", a.imageRights ? "Confirmed" : "No photos sent");
    fd.append("image-notes", a.imageNotes);
    fd.append("page-pictures", bannerPages.map((pg) => `${pg}: ${describePick(pg)}`).join("\n"));
    fd.append("home-headline", a.headline);
    fd.append("about-text", a.aboutText);
    fd.append(
      "services-text",
      a.services
        .filter((sv) => sv.name.trim() || sv.text.trim())
        .map((sv) => `${sv.name.trim()}: ${sv.text.trim()}`)
        .join("\n"),
    );
    fd.append(
      "contact-details",
      [
        a.contactPhone && `Phone: ${a.contactPhone}`,
        a.contactEmail && `Email: ${a.contactEmail}`,
        a.contactAddress && `Address: ${a.contactAddress}`,
        a.contactHours && `Hours: ${a.contactHours}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    fd.append(
      "page-words",
      wordPages
        .filter((pg) => (a.pageTexts[pg] ?? "").trim())
        .map((pg) => `${pg}:\n${a.pageTexts[pg].trim()}`)
        .join("\n\n"),
    );
    if (contentDoc) fd.append("content-doc", contentDoc, contentDoc.name);
    fd.append("quote", quoteText);
    fd.append("quote-total", `$${quote.total}${quote.hasToConfirm ? " plus items to confirm" : ""}`);
    fd.append("care-plan-monthly", quote.monthly ? `$${quote.monthly} a month` : "None");
    if (logoFile && a.logo === "have") fd.append("logo", logoFile, logoFile.name);
    images.forEach((pic, i) => fd.append(`image${i + 1}`, pic.file, pic.file.name));

    try {
      // No Content-Type header: the browser sets the right one for file uploads.
      const res = await fetch("/__forms.html", { method: "POST", body: fd });
      if (!res.ok) throw new Error(String(res.status));
      if (location.hostname === "localhost" || location.hostname === "127.0.0.1") throw new Error("preview");
      setStatus("sent");
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors.
      }
    } catch {
      setStatus("error");
    }
  }

  function startAgain() {
    setA(EMPTY);
    setImages([]);
    setLogoFile(null);
    setContentDoc(null);
    setPhotoNote("");
    setPreviewPage(0);
    setError("");
    setStep(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }

  if (status === "sent") {
    return (
      <div className="sheet mx-auto flex max-w-[720px] flex-col gap-4 px-6 py-10 md:px-12">
        <h2 className="m-0 text-[30px] leading-tight font-extrabold text-navy">Thanks, it&apos;s on my bench.</h2>
        <p className="m-0">Here&apos;s what happens next:</p>
        <ol className="m-0 flex flex-col gap-2 pl-5">
          <li>I&apos;ll look over your answers and photos and reply within two working days.</li>
          <li>
            I&apos;ll confirm the price, including anything marked &ldquo;to confirm&rdquo;, and ask any questions.
          </li>
          <li>
            Once you&apos;re happy, you pay a {Math.round(PRICES.depositRate * 100)}% deposit and I start building.
          </li>
          <li>You check the site, we make one round of changes, then it goes live and I show you how to run it.</li>
        </ol>
        <p className="m-0">
          A copy of your answers has come to me at <a href="mailto:cheryl@shed30.com">cheryl@shed30.com</a>. If you
          think of something else, just email me.
        </p>
        <p className="m-0 -rotate-2 font-hand text-[28px] text-teal-dark">Cheryl</p>
      </div>
    );
  }

  const fieldsets: React.ReactNode[] = [
    // 0. About you
    <div key="you" className="flex flex-col gap-5">
      <Field id="ss-name" text="Your name">
        <input
          id="ss-name"
          className={input}
          autoComplete="name"
          value={a.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>
      <Field id="ss-email" text="Email">
        <input
          id="ss-email"
          type="email"
          className={input}
          autoComplete="email"
          value={a.email}
          onChange={(e) => set("email", e.target.value)}
        />
      </Field>
      <Field id="ss-phone" text={<>Phone {optional}</>}>
        <input
          id="ss-phone"
          type="tel"
          className={input}
          autoComplete="tel"
          value={a.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
      </Field>
      <Field id="ss-business" text="Business name">
        <input
          id="ss-business"
          className={input}
          autoComplete="organization"
          value={a.business}
          onChange={(e) => set("business", e.target.value)}
        />
      </Field>
      <Field id="ss-location" text={<>Town or region {optional}</>}>
        <input
          id="ss-location"
          className={input}
          value={a.location}
          onChange={(e) => set("location", e.target.value)}
        />
      </Field>
    </div>,

    // 1. Your business
    <div key="business" className="flex flex-col gap-5">
      <Field
        id="ss-what"
        text="What does your business do?"
        note="A few sentences is plenty. Write it the way you'd explain it to a customer."
      >
        <textarea
          id="ss-what"
          rows={4}
          className={`${input} resize-y`}
          value={a.whatYouDo}
          onChange={(e) => set("whatYouDo", e.target.value)}
        />
      </Field>
      <Field id="ss-customers" text={<>Who are your customers? {optional}</>}>
        <input
          id="ss-customers"
          className={input}
          value={a.customers}
          onChange={(e) => set("customers", e.target.value)}
        />
      </Field>
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className={`${label} mb-2`}>What do you most want visitors to do?</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {MAIN_ACTIONS.map((m) => (
            <Choice
              key={m}
              name="ss-action"
              value={m}
              title={m}
              checked={a.mainAction === m}
              onChange={() => set("mainAction", m)}
            />
          ))}
        </div>
      </fieldset>
      <Field
        id="ss-like"
        text={<>Any websites you like? {optional}</>}
        note="Links or names, and what you like about them."
      >
        <textarea
          id="ss-like"
          rows={2}
          className={`${input} resize-y`}
          value={a.sitesYouLike}
          onChange={(e) => set("sitesYouLike", e.target.value)}
        />
      </Field>
    </div>,

    // 2. Pick a design
    <fieldset key="design" className="m-0 border-0 p-0">
      <legend className="sr-only">Pick a design to start from</legend>
      <p className="mt-0 mb-4">
        Each design is a starting point. Your words, photos, colours and logo go into it, and the layout can be adjusted
        to suit you.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {TEMPLATES.map((t) => {
          const on = a.template === t.id;
          return (
            <div
              key={t.id}
              className={`flex flex-col overflow-hidden rounded-md border bg-white ${on ? "border-teal ring-2 ring-teal/40" : "border-[#AEB6BA]"}`}
            >
              <label className="flex cursor-pointer flex-col">
                <img
                  src={t.image}
                  alt=""
                  width={700}
                  height={440}
                  loading="lazy"
                  className="block aspect-[16/10] h-auto w-full object-cover object-top"
                />
                <span className="flex items-start gap-3 px-4 pt-3">
                  <input
                    type="radio"
                    name="ss-template"
                    value={t.id}
                    checked={on}
                    onChange={() => set("template", t.id)}
                    className="mt-1.5 accent-teal"
                  />
                  <span>
                    <span className="block font-display text-lg font-bold text-navy">{t.name}</span>
                    <span className="block text-[15px] leading-snug">{t.style}</span>
                    <span className="block text-[15px] leading-snug text-muted">Good for: {t.goodFor}</span>
                  </span>
                </span>
              </label>
              <a
                href={t.site}
                target="_blank"
                rel="noopener"
                className="px-4 pt-1 pb-3 pl-11 text-[15px] font-semibold"
              >
                View the sample site
                <span className="sr-only"> for {t.name} (opens in a new tab)</span> ↗
              </a>
            </div>
          );
        })}
      </div>
    </fieldset>,

    // 3. Colours
    <div key="colours" className="flex flex-col gap-5">
      <fieldset className="m-0 border-0 p-0">
        <legend className="sr-only">Pick a colour palette</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {PALETTES.map((p) => {
            const on = a.palette === p.id;
            return (
              <label
                key={p.id}
                className={`flex cursor-pointer flex-col gap-3 rounded-md border bg-white p-3 ${on ? "border-teal ring-2 ring-teal/40" : "border-[#AEB6BA]"}`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="ss-palette"
                    value={p.id}
                    checked={on}
                    onChange={() => set("palette", p.id)}
                    className="accent-teal"
                  />
                  <span className="font-semibold text-navy">{p.name}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="block rounded border border-black/10 p-3"
                  style={{ background: p.background }}
                >
                  <span className="block font-display text-[17px] font-extrabold" style={{ color: p.main }}>
                    Your business name
                  </span>
                  <span className="mt-1 block text-[14px] leading-snug" style={{ color: p.text }}>
                    A short line about what you do.
                  </span>
                  <span
                    className="mt-2 inline-block rounded px-3 py-1 text-[13px] font-bold text-white"
                    style={{ background: p.accent }}
                  >
                    Get in touch
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <Field
        id="ss-brand"
        text={<>Already have brand colours? {optional}</>}
        note="Tell me them here (colour names or codes) and I'll use them instead."
      >
        <input
          id="ss-brand"
          className={input}
          value={a.brandColours}
          onChange={(e) => set("brandColours", e.target.value)}
        />
      </Field>
    </div>,

    // 4. Logo
    <div key="logo" className="flex flex-col gap-5">
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="sr-only">Your logo</legend>
        <Choice
          name="ss-logo"
          value="have"
          title="I have a logo"
          text="Upload it below."
          checked={a.logo === "have"}
          onChange={() => set("logo", "have")}
        />
        <Choice
          name="ss-logo"
          value="text"
          title="Use my business name as text for now"
          text="A tidy text logo, included in the price."
          checked={a.logo === "text"}
          onChange={() => set("logo", "text")}
        />
        <Choice
          name="ss-logo"
          value="design"
          title="I'd like a logo designed"
          text={`A simple logo designed by Cheryl, $${PRICES.logoDesign}.`}
          checked={a.logo === "design"}
          onChange={() => set("logo", "design")}
        />
      </fieldset>
      {a.logo === "have" && (
        <Field
          id="ss-logofile"
          text="Upload your logo"
          note="PNG, JPG or SVG, under 5 MB. A PNG with a see-through background works best, at least 500 pixels wide."
        >
          <input
            id="ss-logofile"
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            className="text-base"
            onChange={(e) => addLogo(e.target.files)}
          />
          {logoFile && <p className={hint}>Added: {logoFile.name}</p>}
        </Field>
      )}
      {a.logo === "design" && (
        <Field id="ss-lognotes" text={<>Any ideas for the logo? {optional}</>}>
          <textarea
            id="ss-lognotes"
            rows={3}
            className={`${input} resize-y`}
            value={a.logoNotes}
            onChange={(e) => set("logoNotes", e.target.value)}
          />
        </Field>
      )}
    </div>,

    // 5. Domain and hosting
    <div key="domain" className="flex flex-col gap-6">
      <p className="m-0">
        Your domain is your web address, like yourbusiness.co.nz. Hosting is where the website lives so people can visit
        it.
      </p>
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className={`${label} mb-2`}>Do you have a domain?</legend>
        <Choice
          name="ss-domain"
          value="have"
          title="Yes, I have one"
          checked={a.domain === "have"}
          onChange={() => set("domain", "have")}
        />
        <Choice
          name="ss-domain"
          value="need"
          title="No, I need one"
          text="Registered in your name, so you always own it."
          checked={a.domain === "need"}
          onChange={() => set("domain", "need")}
        />
        <Choice
          name="ss-domain"
          value="unsure"
          title="I'm not sure"
          checked={a.domain === "unsure"}
          onChange={() => set("domain", "unsure")}
        />
      </fieldset>
      {a.domain !== "unsure" && (
        <Field
          id="ss-domainname"
          text={
            <>
              {a.domain === "have" ? "What is it?" : "Any name in mind?"} {optional}
            </>
          }
        >
          <input
            id="ss-domainname"
            className={input}
            value={a.domainName}
            onChange={(e) => set("domainName", e.target.value)}
          />
        </Field>
      )}
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className={`${label} mb-2`}>Do you have hosting?</legend>
        <Choice
          name="ss-hosting"
          value="need"
          title="No, please set it up for me"
          text="Set up on Netlify, included in the price."
          checked={a.hosting === "need"}
          onChange={() => set("hosting", "need")}
        />
        <Choice
          name="ss-hosting"
          value="have"
          title="Yes, I have hosting"
          checked={a.hosting === "have"}
          onChange={() => set("hosting", "have")}
        />
        <Choice
          name="ss-hosting"
          value="unsure"
          title="I'm not sure"
          checked={a.hosting === "unsure"}
          onChange={() => set("hosting", "unsure")}
        />
      </fieldset>
      <Tick checked={a.carePlan} onChange={(v) => set("carePlan", v)}>
        <strong className="text-navy">Add the care plan, ${PRICES.carePlanMonthly} a month.</strong> I look after the
        hosting, make small updates when you ask, and check the site is working. Optional, and you can stop any time.
      </Tick>
    </div>,

    // 6. Pages and features
    <div key="pages" className="flex flex-col gap-6">
      <div>
        <p className={`${label} m-0`}>Included in every site</p>
        <p className="m-0 mt-1">{INCLUDED_PAGES.join(", ")}</p>
      </div>
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className={`${label} mb-1`}>Extra pages, ${PRICES.extraPage} each</legend>
        <p className={`${hint} mb-1`}>Pages of text and photos.</p>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {EXTRA_PAGE_IDEAS.map((p) => (
            <Tick key={p} checked={a.extraPages.includes(p)} onChange={(v) => toggle("extraPages", p, v)}>
              {p}
            </Tick>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <Field id="ss-othercount" text="Other pages">
          <input
            id="ss-othercount"
            type="number"
            min={0}
            max={20}
            inputMode="numeric"
            className={input}
            value={a.otherPagesCount || ""}
            onChange={(e) => set("otherPagesCount", Math.min(20, Math.max(0, Number(e.target.value) || 0)))}
          />
        </Field>
        <Field id="ss-othernames" text={<>What are they? {optional}</>}>
          <input
            id="ss-othernames"
            className={input}
            value={a.otherPagesNames}
            onChange={(e) => set("otherPagesNames", e.target.value)}
          />
        </Field>
      </div>
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className={`${label} mb-2`}>Features</legend>
        <Tick checked={a.features.includes("gallery")} onChange={(v) => toggle("features", "gallery", v)}>
          {FIXED_FEATURES[0].label}, ${PRICES.gallery}
        </Tick>
        <Tick checked={a.features.includes("requestForm")} onChange={(v) => toggle("features", "requestForm", v)}>
          {FIXED_FEATURES[1].label}, ${PRICES.requestForm}
        </Tick>
      </fieldset>
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className={`${label} mb-1`}>Bigger features</legend>
        <p className={`${hint} mb-1`}>
          These take more building and looking after, so Cheryl prices them once she knows what you need.
        </p>
        {QUOTED_FEATURES.map((f) => (
          <Tick key={f.id} checked={a.features.includes(f.id)} onChange={(v) => toggle("features", f.id, v)}>
            {f.label}
          </Tick>
        ))}
      </fieldset>
      <Field id="ss-otherfeature" text={<>Anything else you need? {optional}</>}>
        <input
          id="ss-otherfeature"
          className={input}
          value={a.otherFeature}
          onChange={(e) => set("otherFeature", e.target.value)}
        />
      </Field>
    </div>,

    // Your words
    <div key="words" className="flex flex-col gap-7">
      <p className="m-0">
        Write as much or as little as you like. Anything you leave blank, Cheryl can help you with. You&apos;ll see your
        words on each page in the preview at the end.
      </p>

      <div className="flex flex-col gap-2 rounded-md bg-teal-wash px-4 py-4">
        <label htmlFor="ss-doc" className={label}>
          Already have your words in a document? {optional}
        </label>
        <p className={hint}>
          Upload a brochure, Word file or PDF and Cheryl will take the words from it. Word, PDF or text file, under 2
          MB.
        </p>
        <input
          id="ss-doc"
          type="file"
          accept=".pdf,.doc,.docx,.txt,.rtf,.odt"
          className="text-base"
          onChange={(e) => addDoc(e.target.files)}
        />
        {contentDoc && (
          <p className={hint}>
            Added: {contentDoc.name}{" "}
            <button
              type="button"
              onClick={() => setContentDoc(null)}
              className="cursor-pointer border-0 bg-transparent p-0 text-[15px] font-semibold text-teal-dark underline"
            >
              Remove
            </button>
          </p>
        )}
      </div>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-1 font-display text-xl font-bold text-navy">Home page</legend>
        <Field
          id="ss-headline"
          text={<>Main heading {optional}</>}
          note="The first thing people read. For example: Reliable plumbing across Whanganui."
        >
          <input
            id="ss-headline"
            className={input}
            maxLength={80}
            value={a.headline}
            onChange={(e) => set("headline", e.target.value)}
          />
        </Field>
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-1 font-display text-xl font-bold text-navy">About page</legend>
        <Field
          id="ss-about"
          text={<>Your story {optional}</>}
          note="How you started, what you care about, and why customers choose you."
        >
          <textarea
            id="ss-about"
            rows={5}
            className={`${input} resize-y`}
            value={a.aboutText}
            onChange={(e) => set("aboutText", e.target.value)}
          />
        </Field>
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-1 font-display text-xl font-bold text-navy">Services page</legend>
        <p className={hint}>List the main things you offer, with a line or two about each.</p>
        {a.services.map((sv, i) => (
          <div key={i} className="grid gap-2 rounded-md border border-rule bg-paper px-3 py-3 sm:grid-cols-[1fr_2fr]">
            <div className="flex flex-col gap-1">
              <label htmlFor={`ss-svc-${i}`} className="text-[15px] font-semibold text-navy">
                Service {i + 1}
              </label>
              <input
                id={`ss-svc-${i}`}
                className={input}
                value={sv.name}
                onChange={(e) => setService(i, "name", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={`ss-svctext-${i}`} className="text-[15px] font-semibold text-navy">
                About this service
              </label>
              <textarea
                id={`ss-svctext-${i}`}
                rows={2}
                className={`${input} resize-y`}
                value={sv.text}
                onChange={(e) => setService(i, "text", e.target.value)}
              />
            </div>
            {a.services.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  set(
                    "services",
                    a.services.filter((_, j) => j !== i),
                  )
                }
                className="cursor-pointer justify-self-start border-0 bg-transparent p-0 text-[15px] font-semibold text-teal-dark underline"
              >
                Remove<span className="sr-only"> service {i + 1}</span>
              </button>
            )}
          </div>
        ))}
        {a.services.length < MAX_SERVICES && (
          <button
            type="button"
            onClick={() => set("services", [...a.services, { name: "", text: "" }])}
            className="cursor-pointer self-start rounded-md border-2 border-navy bg-transparent px-4 py-2 font-display text-[15px] font-bold text-navy"
          >
            + Add another service
          </button>
        )}
      </fieldset>

      {wordPages.length > 0 && (
        <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
          <legend className="mb-1 font-display text-xl font-bold text-navy">Your extra pages</legend>
          {wordPages.map((pg) => (
            <Field
              key={pg}
              id={`ss-page-${pg}`}
              text={
                <>
                  {pg} page {optional}
                </>
              }
            >
              <textarea
                id={`ss-page-${pg}`}
                rows={3}
                className={`${input} resize-y`}
                value={a.pageTexts[pg] ?? ""}
                onChange={(e) => set("pageTexts", { ...a.pageTexts, [pg]: e.target.value })}
              />
            </Field>
          ))}
        </fieldset>
      )}

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-1 font-display text-xl font-bold text-navy">Contact page</legend>
        <p className={hint}>What customers will see on your website. Leave out anything you don&apos;t want shown.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="ss-cphone" text={<>Phone {optional}</>}>
            <input
              id="ss-cphone"
              type="tel"
              className={input}
              value={a.contactPhone}
              onChange={(e) => set("contactPhone", e.target.value)}
            />
          </Field>
          <Field id="ss-cemail" text={<>Email {optional}</>}>
            <input
              id="ss-cemail"
              type="email"
              className={input}
              value={a.contactEmail}
              onChange={(e) => set("contactEmail", e.target.value)}
            />
          </Field>
          <Field id="ss-caddress" text={<>Address {optional}</>}>
            <input
              id="ss-caddress"
              className={input}
              value={a.contactAddress}
              onChange={(e) => set("contactAddress", e.target.value)}
            />
          </Field>
          <Field id="ss-chours" text={<>Opening hours {optional}</>}>
            <input
              id="ss-chours"
              className={input}
              value={a.contactHours}
              onChange={(e) => set("contactHours", e.target.value)}
            />
          </Field>
        </div>
      </fieldset>
    </div>,

    // Photos
    <div key="photos" className="flex flex-col gap-6">
      <p className="m-0">
        Add up to {MAX_IMAGES} photos of your work, your place or your team, then choose which one goes at the top of
        each page. No photos yet? Skip this step and send them later, or ask me to make a banner for you.
      </p>
      <div className="rounded-md bg-teal-wash px-4 py-4">
        <p className={`${label} m-0`}>What works best</p>
        <ul className="m-0 mt-2 flex flex-col gap-1 pl-5 text-[16px] leading-snug">
          <li>
            <strong>Page banners:</strong> landscape (wider than it is tall), at least 1600 pixels wide.
          </li>
          <li>
            <strong>Other photos:</strong> at least 1000 pixels wide. Landscape or portrait both work in a gallery.
          </li>
          <li>
            <strong>File type and size:</strong> JPG or PNG, up to 20 MB each. Photos straight off a phone are fine:
            they&apos;re made smaller before sending.
          </li>
          <li>
            <strong>Good photos:</strong> sharp, well lit, and showing real work, places or people. Avoid screenshots or
            photos with text on them.
          </li>
        </ul>
      </div>

      {images.length < MAX_IMAGES ? (
        <Field
          id="ss-images"
          text={images.length ? "Add more photos" : "Add photos"}
          note={
            images.length
              ? `${images.length} of ${MAX_IMAGES} added. You can pick several at once.`
              : "You can pick several at once."
          }
        >
          <input
            id="ss-images"
            type="file"
            accept="image/*"
            multiple
            className="text-base"
            onChange={(e) => {
              addImages(e.target.files);
              e.target.value = "";
            }}
          />
        </Field>
      ) : (
        <p className={hint}>You&apos;ve added the most photos ({MAX_IMAGES}). Remove one to add another.</p>
      )}
      {busy && <p className={hint}>Getting your photos ready…</p>}
      {photoNote && <p className="m-0 text-[15px] leading-snug text-brass-dark">{photoNote}</p>}

      {images.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="m-0 text-xl text-navy">Your photos</h3>
          <p className={hint}>The order here is the order they appear in your gallery.</p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {images.map((pic, i) => {
              const usedOn = bannerPages.filter(
                (pg) => picks[pg]?.kind === "photo" && (picks[pg] as { id: string }).id === pic.id,
              );
              return (
                <li
                  key={pic.id}
                  className="flex flex-wrap items-center gap-3 rounded-md border border-rule bg-white p-2.5"
                >
                  <img
                    src={photoUrls[pic.id]}
                    alt=""
                    className="block h-[64px] w-[88px] shrink-0 rounded object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="m-0 font-semibold text-navy">Photo {i + 1}</p>
                    <p className="m-0 truncate text-[14px] text-muted">{pic.file.name}</p>
                    <p className="m-0 text-[14px] text-teal-dark">
                      {usedOn.length ? `Banner on: ${usedOn.join(", ")}` : "Gallery only"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => movePhoto(i, -1)}
                      disabled={i === 0}
                      aria-label={`Move photo ${i + 1} up`}
                      className="h-10 w-10 cursor-pointer rounded-md border-[1.5px] border-navy bg-white text-navy disabled:cursor-default disabled:opacity-40"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => movePhoto(i, 1)}
                      disabled={i === images.length - 1}
                      aria-label={`Move photo ${i + 1} down`}
                      className="h-10 w-10 cursor-pointer rounded-md border-[1.5px] border-navy bg-white text-navy disabled:cursor-default disabled:opacity-40"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => removePhoto(pic.id)}
                      className="cursor-pointer rounded-md border-[1.5px] border-[#A23B2A] bg-white px-3 text-[15px] font-semibold text-[#A23B2A]"
                    >
                      Remove<span className="sr-only"> photo {i + 1}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <Tick checked={a.imageRights} onChange={(v) => set("imageRights", v)}>
            These are my photos, or I have permission to use them. Anyone who can be recognised in them is happy for
            them to be on my website.
          </Tick>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <h3 className="m-0 text-xl text-navy">A picture for each page</h3>
        <p className={hint}>
          Pick the photo for the top of each page. No photo that suits? Choose &ldquo;Make me one&rdquo; and I&apos;ll
          design a banner for that page (${PRICES.bannerDesign} each).
        </p>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {bannerPages.map((pg) => {
            const pick = picks[pg];
            const value =
              a.pagePictures[pg] &&
              (a.pagePictures[pg] === "make" || a.pagePictures[pg] === "none" || photoUrls[a.pagePictures[pg]])
                ? a.pagePictures[pg]
                : "";
            return (
              <li key={pg} className="flex flex-wrap items-center gap-3 rounded-md border border-rule bg-white p-2.5">
                {pick?.kind === "photo" ? (
                  <img
                    src={photoUrls[pick.id]}
                    alt=""
                    className="block h-[48px] w-[72px] shrink-0 rounded object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`flex h-[48px] w-[72px] shrink-0 items-center justify-center rounded text-center text-[11px] leading-tight font-semibold ${
                      pick?.kind === "make" ? "bg-navy text-cream" : "border border-dashed border-pencil text-muted"
                    }`}
                  >
                    {pick?.kind === "make" ? "Made for you" : "None"}
                  </span>
                )}
                <label htmlFor={`ss-pic-${pg}`} className="min-w-[90px] flex-1 font-semibold text-navy">
                  {pg}
                </label>
                <select
                  id={`ss-pic-${pg}`}
                  value={value}
                  onChange={(e) => setPagePicture(pg, e.target.value)}
                  className="box-border min-w-0 flex-[1_1_220px] rounded-md border border-[#AEB6BA] bg-white px-3 py-2.5 text-base"
                >
                  <option value="">
                    {pick?.kind === "photo" && !value
                      ? `Choose for me (Photo ${photoNumber(pick.id)})`
                      : "Choose for me"}
                  </option>
                  {images.map((pic, i) => (
                    <option key={pic.id} value={pic.id}>
                      Photo {i + 1}: {pic.file.name}
                    </option>
                  ))}
                  <option value="make">Make me one (+${PRICES.bannerDesign})</option>
                  <option value="none">No picture</option>
                </select>
              </li>
            );
          })}
        </ul>
      </div>

      <Field
        id="ss-imagenotes"
        text={<>Anything about the photos? {optional}</>}
        note="For example, a photo you'd like cropped, or what a made-for-you banner should show."
      >
        <input
          id="ss-imagenotes"
          className={input}
          value={a.imageNotes}
          onChange={(e) => set("imageNotes", e.target.value)}
        />
      </Field>
    </div>,

    // Check and send
    <div key="review" className="flex flex-col gap-6">
      {canPreview && (
        <div className="flex max-w-[640px] flex-col gap-3">
          {preview("large", previewPages[Math.min(previewPage, previewPages.length - 1)])}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setPreviewPage((i) => Math.max(0, Math.min(i, previewPages.length - 1) - 1))}
              disabled={previewPage === 0}
              className="cursor-pointer rounded-md border-2 border-navy bg-transparent px-4 py-2 font-display text-[15px] font-bold text-navy disabled:cursor-default disabled:opacity-40"
            >
              ← Previous page
            </button>
            <p aria-live="polite" className="m-0 text-[15px] font-semibold text-navy">
              Page {Math.min(previewPage, previewPages.length - 1) + 1} of {previewPages.length}:{" "}
              {previewPages[Math.min(previewPage, previewPages.length - 1)]}
            </p>
            <button
              type="button"
              onClick={() => setPreviewPage((i) => Math.min(previewPages.length - 1, i + 1))}
              disabled={previewPage >= previewPages.length - 1}
              className="cursor-pointer rounded-md border-2 border-navy bg-transparent px-4 py-2 font-display text-[15px] font-bold text-navy disabled:cursor-default disabled:opacity-40"
            >
              Next page →
            </button>
          </div>
        </div>
      )}
      <dl className="m-0 grid gap-x-6 gap-y-2 sm:grid-cols-[180px_1fr]">
        {[
          ["Business", a.business],
          ["Contact", `${a.name}, ${a.email}${a.phone ? `, ${a.phone}` : ""}`],
          ["Design", TEMPLATES.find((t) => t.id === a.template)?.name ?? ""],
          [
            "Colours",
            (PALETTES.find((p) => p.id === a.palette)?.name ?? "") +
              (a.brandColours ? ` (your colours: ${a.brandColours})` : ""),
          ],
          [
            "Logo",
            {
              have: logoFile ? `Uploaded: ${logoFile.name}` : "Uploading my own",
              text: "Text logo for now",
              design: "Designed by Cheryl",
            }[a.logo],
          ],
          ["Your words", contentDoc ? `Document added: ${contentDoc.name}` : "Typed in the form"],
          ["Photos", images.length ? `${images.length} added` : "None yet"],
          ["Page pictures", bannerPages.map((pg) => `${pg}: ${describePick(pg)}`).join(" · ")],
        ].map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-semibold text-navy">{k}</dt>
            <dd className="m-0">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="sm:hidden">
        <h3 className="m-0 mb-2 text-xl text-navy">Your quote</h3>
        <QuoteTable quote={quote} />
      </div>
      <Tick checked={a.consent} onChange={(v) => set("consent", v)}>
        I understand my answers and photos are sent to Cheryl at Shed30 to prepare my website and quote, as set out in
        the{" "}
        <button
          type="button"
          onClick={() => setShowPrivacy(true)}
          className="cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] text-teal-dark underline"
        >
          privacy statement
        </button>
        .
      </Tick>
    </div>,
  ];

  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="min-w-0 flex-[2_1_560px]">
        {/* Progress */}
        <ol aria-label="Steps" className="m-0 mb-6 flex list-none flex-wrap gap-2 p-0">
          {STEPS.map((s, i) => (
            <li key={s}>
              <span
                aria-current={i === step ? "step" : undefined}
                className={`inline-block rounded-full px-3 py-1 text-[14px] font-semibold ${
                  i === step ? "bg-navy text-cream" : i < step ? "bg-teal-wash text-teal-deeper" : "bg-paper text-muted"
                }`}
              >
                {i + 1}. {s}
              </span>
            </li>
          ))}
        </ol>

        <section className="sheet px-5 pt-8 pb-8 md:px-10">
          <p className="m-0 font-mono text-[14px] text-teal-dark">
            Step {step + 1} of {STEPS.length}
          </p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="m-0 mt-1 mb-6 text-[28px] leading-tight font-extrabold text-navy outline-none md:text-[34px]"
          >
            {STEPS[step]}
          </h2>

          {fieldsets[step]}

          {error && (
            <p role="alert" className="m-0 mt-6 text-base font-semibold text-[#A23B2A]">
              {error}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="m-0 mt-6 text-base text-[#A23B2A]">
              {isPreviewSite() ? (
                <>
                  Sending only works on the live site (shed30.com). On your own computer, the form can&apos;t reach
                  Netlify, so nothing is sent. Everything else can be tested here.
                </>
              ) : (
                <>
                  Sorry, that didn&apos;t send. Please try again, or email me at{" "}
                  <a href="mailto:cheryl@shed30.com">cheryl@shed30.com</a>.
                </>
              )}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={back}
                className="cursor-pointer rounded-md border-2 border-navy bg-transparent px-5 py-3 font-display text-base font-bold text-navy"
              >
                ← Back
              </button>
            ) : (
              <span />
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                disabled={busy}
                className="cursor-pointer rounded-md border-0 bg-navy px-6 py-3.5 font-display text-base font-bold text-cream disabled:opacity-70"
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={status === "sending" || busy}
                className="cursor-pointer rounded-md border-0 bg-navy px-6 py-3.5 font-display text-base font-bold text-cream disabled:opacity-70"
              >
                {status === "sending" ? "Sending…" : "Send to Cheryl →"}
              </button>
            )}
          </div>
        </section>

        <p className="mt-4 mb-0 text-[15px] text-muted">
          Your answers are saved in this browser as you go, so you can come back later. Photos need adding again.{" "}
          <button
            type="button"
            onClick={startAgain}
            className="cursor-pointer border-0 bg-transparent p-0 text-[15px] font-semibold text-teal-dark underline"
          >
            Start again
          </button>
        </p>
      </div>

      {/* Rough preview and live quote on wider screens */}
      <aside
        aria-label="Your preview and quote"
        className="sheet hidden min-w-0 flex-[1_1_300px] px-6 pt-7 pb-6 sm:block md:sticky md:top-24"
      >
        {canPreview && step >= 3 && step < STEPS.length - 1 && (
          <div className="mb-6">
            <h2 className="m-0 mb-3 text-[22px] leading-tight font-extrabold text-navy">Preview</h2>
            {preview("small")}
          </div>
        )}
        <h2 className="m-0 mb-3 text-[22px] leading-tight font-extrabold text-navy">Your quote</h2>
        <div aria-live="polite">
          <QuoteTable quote={quote} />
        </div>
      </aside>

      {showPrivacy && createPortal(<PrivacyPopup onClose={closePrivacy} />, document.body)}
    </div>
  );
}

// True on Cheryl's own computer, where Netlify Forms can't receive anything.
function isPreviewSite() {
  return typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname);
}

/** The privacy statement in a pop-up, so reading it doesn't take people out of the wizard. */
function PrivacyPopup({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-4 py-8 md:py-14">
      <div aria-hidden="true" className="fixed inset-0 bg-[rgba(15,44,66,0.55)]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-dialog-title"
        className="relative w-full max-w-[780px] border border-rule bg-paper px-6 pt-8 pb-8 text-ink shadow-[0_24px_48px_rgba(15,44,66,0.35)] md:px-10"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="privacy-dialog-title" className="m-0 text-[30px] leading-tight font-extrabold text-navy">
            Privacy statement
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-11 w-11 flex-none cursor-pointer rounded-full border-[1.5px] border-navy bg-white text-[22px] leading-none text-navy"
          >
            ×
          </button>
        </div>
        <PrivacyText />
        <p className="mt-8 mb-0">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border-0 bg-navy px-6 py-3 font-display text-base font-bold text-cream"
          >
            Back to the Site Starter
          </button>
        </p>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Tape } from "./Decor";

// A picture or video shown in a project's pop-up.
type Media = {
  kind: "image" | "video";
  src: string;
  alt: string;
  poster?: string; // first frame for videos
  portrait?: boolean; // phone-shaped, shown narrower
};

type Project = {
  no: string;
  title: string;
  tag: string;
  img: string; // card picture
  alt: string;
  pos: string; // which part of the card picture shows
  tilt: string;
  tapeTilt: string;
  challenge?: string;
  built: string;
  result: string;
  more?: string; // extra detail shown only in the pop-up
  media: Media[];
  link?: { href: string; label: string }; // somewhere visitors can try it
};

const G = "/images/work/gallery";

const PROJECTS: Project[] = [
  {
    no: "01",
    title: "Lens Trail",
    tag: "App · Photography and exploring",
    img: "/images/work/lens-trail.webp",
    alt: "Lens Trail: three phone screens showing photo trails from Dili, Timor-Leste, beside the words Capture. Complete. Share.",
    pos: "left center",
    tilt: "rotate-[0.5deg]",
    tapeTilt: "rotate-[4deg]",
    challenge: "People want to get out and explore, but aren't always sure where to go or what to look for.",
    built:
      "A photo mission app. Draw a mission card, capture what you find and build a shareable photo trail, with a daily mission, points and streaks.",
    result: "Ready for testing, with a feedback survey for testers.",
    more: "Pick a theme, choose hunt mode or explore mode, then work through the missions. Finished trails become a photo grid or a carousel ready to share.",
    media: [
      {
        kind: "image",
        src: `${G}/lens-trail-1.webp`,
        alt: "Lens Trail overview: Capture. Complete. Share. with three phone screens",
      },
      {
        kind: "image",
        src: `${G}/lens-trail-2.webp`,
        alt: "Lens Trail screen for picking a theme",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/lens-trail-3.webp`,
        alt: "Lens Trail hunt mode screen",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/lens-trail-4.webp`,
        alt: "Lens Trail explore mode screen",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/lens-trail-5.webp`,
        alt: "A finished Lens Trail with its photo grid",
        portrait: true,
      },
    ],
    link: { href: "https://lens-trail.vercel.app", label: "Try Lens Trail" },
  },
  {
    no: "02",
    title: "NZSL Live",
    tag: "Accessibility prototype · AI",
    img: "/images/work/nzsl-live.webp",
    alt: "NZSL Live: two people signing in front of a misty New Zealand landscape",
    pos: "center 30%",
    tilt: "-rotate-[0.4deg]",
    tapeTilt: "-rotate-[2deg]",
    challenge: "NZSL interpreters are rarely available for everyday, unplanned conversations.",
    built:
      "A proof-of-concept web app and browser extension with live captions, hand tracking, an NZSL avatar for common words and te reo Māori word recognition.",
    result: "Demoed at the AI Hackathon Festival. Next step: Deaf-led review and licensed NZSL content.",
    more: "Live camera mode captions a speaker in person and speaks typed replies aloud. A browser overlay adds captions to Zoom, Teams and Meet. The avatar plays real NZSL Online signs for about 35 words, and a sign-to-text preview compares your hand, face and body movement against 37 dictionary clips.",
    media: [
      {
        kind: "image",
        src: `${G}/nzsl-live-2.webp`,
        alt: "NZSL Live home screen: Every word. Every time.",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/nzsl-live-3.webp`,
        alt: "Live camera mode with hand tracking and live captions",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/nzsl-live-4.webp`,
        alt: "Live camera mode tracking both hands while captions appear",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/nzsl-live-5.webp`,
        alt: "Live NZSL avatar and sign-to-text previews with a fingerspelled Kia ora example",
      },
      {
        kind: "image",
        src: `${G}/nzsl-live-6.webp`,
        alt: "Sign-to-text practice: face and hand tracking while recording a sign",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/nzsl-live-1.webp`,
        alt: "NZSL Live poster: Learn, connect, communicate",
        portrait: true,
      },
    ],
  },
  {
    no: "03",
    title: "ChildSafe",
    tag: "Privacy tool · Child safety",
    img: "/images/work/childsafe.webp",
    alt: "A group photo after ChildSafe has covered the faces that were chosen",
    pos: "center 30%",
    tilt: "-rotate-[0.5deg]",
    tapeTilt: "rotate-[3deg]",
    challenge: "Parents share photos of their children with little thought for what a photo gives away.",
    built:
      "A free browser tool that finds faces, covers the ones you choose and leaves out location and camera details. It all happens on your own phone or computer, and the photo is never uploaded.",
    result: "Live and free to use, with an early video version for laptops and desktops.",
    more: "It grew out of SafeImage NZ, built solo in two days at the AI Hackathon Festival. ChildSafe adds a checklist of other things that can identify a child, such as a uniform, signs or a caption, and is plain about what face finding can miss.",
    media: [
      {
        kind: "image",
        src: `${G}/childsafe-1.webp`,
        alt: "ChildSafe home screen: Share your child's photos with more peace of mind",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/childsafe-2.webp`,
        alt: "How it works: choose a photo, pick the faces to cover, save a safe copy",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/childsafe-3.webp`,
        alt: "Picking the faces to cover in a group photo",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/childsafe-4.webp`,
        alt: "Preview of the saved photo with the chosen faces covered",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/childsafe-5.webp`,
        alt: "Checklist: what else could identify your child here?",
        portrait: true,
      },
      { kind: "image", src: `${G}/childsafe-6.webp`, alt: "Who ChildSafe is for: parents, grandparents and carers" },
      { kind: "image", src: `${G}/childsafe-7.webp`, alt: "What the tool can and can't do", portrait: true },
      {
        kind: "image",
        src: `${G}/safeimage-1.webp`,
        alt: "Where it started: the SafeImage NZ hackathon poster",
        portrait: true,
      },
    ],
  },
  {
    no: "04",
    title: "The Great Kiwi Road Trip",
    tag: "Learning game · Tourism",
    img: "/images/work/road-trip.webp",
    alt: "The Great Kiwi Road Trip banner: a campervan on a coastal road",
    pos: "center",
    tilt: "rotate-[0.6deg]",
    tapeTilt: "rotate-[3deg]",
    challenge:
      "Visitors arrive with little idea how far apart places are, how narrow the roads are, or what's expected of them on the land and on a marae.",
    built:
      "A four-leg driving game from Cape Reinga to Bluff, with one-lane bridges, fatigue, tikanga, Tiaki Promise guidance and more than 250 illustrated place cards.",
    result: "Complete and ready for a tourism or rental car company to offer its customers.",
    more: "Pick a hatchback, campervan or scooter, plan each day, and manage money, fuel and fatigue while learning the road rules and the stories behind each place.",
    media: [
      {
        kind: "video",
        src: "/videos/work/great-kiwi-road-trip.mp4",
        poster: "/videos/work/great-kiwi-road-trip-poster.jpg",
        alt: "Video walk-through of The Great Kiwi Road Trip",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/road-trip-2.webp`,
        alt: "Road trip map from Cape Reinga to Bluff",
      },
      {
        kind: "image",
        src: `${G}/road-trip-3.webp`,
        alt: "Choosing a vehicle: hatchback, campervan or scooter",
      },
      {
        kind: "image",
        src: `${G}/road-trip-4.webp`,
        alt: "A road event card during the trip",
      },
    ],
    link: {
      href: "/games/great-kiwi-road-trip/index.html",
      label: "Play the game",
    },
  },
  {
    no: "05",
    title: "The Kiwi Corner Dairy",
    tag: "Learning game · Idle tycoon",
    img: "/images/work/kiwi-dairy.webp",
    alt: "The Kiwi Corner Dairy: an illustrated corner shop with customers out front",
    pos: "center 40%",
    tilt: "-rotate-[0.6deg]",
    tapeTilt: "rotate-[3deg]",
    built:
      "An idle tycoon game set in a classic New Zealand corner dairy. Serve the counter, stock the shelves, take on staff, and build up the shop.",
    result: "Playable in the browser.",
    media: [
      {
        kind: "video",
        src: "/videos/work/kiwi-corner-dairy.mp4",
        poster: "/videos/work/kiwi-corner-dairy-poster.jpg",
        alt: "Video walk-through of The Kiwi Corner Dairy",
        portrait: true,
      },
      {
        kind: "image",
        src: `${G}/kiwi-dairy-1.webp`,
        alt: "The Kiwi Corner Dairy shop front",
      },
      {
        kind: "image",
        src: `${G}/kiwi-dairy-2.webp`,
        alt: "The shopkeeper behind the dairy counter",
      },
    ],
    link: {
      href: "/games/kiwi-corner-dairy/index.html",
      label: "Play the game",
    },
  },
];

/** Workbench project cards. Each opens a pop-up with screenshots, video and a link to try it. */
export default function Workbench() {
  const [openNo, setOpenNo] = useState<string | null>(null);
  const [shown, setShown] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const project = PROJECTS.find((p) => p.no === openNo) ?? null;

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  function open(no: string, el: HTMLButtonElement) {
    lastTrigger.current = el;
    setShown(0);
    setOpenNo(no);
  }

  function close() {
    setOpenNo(null);
    lastTrigger.current?.focus();
  }

  const item = project?.media[shown] ?? null;

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-6 gap-y-8">
        {PROJECTS.map((p) => (
          <article
            key={p.no}
            className={`card-shadow relative flex flex-col gap-2.5 border border-rule bg-white px-5 pt-[26px] pb-6 ${p.tilt}`}
          >
            <Tape className={`-top-3 left-1/2 -ml-[43px] h-6 w-[86px] ${p.tapeTilt}`} />
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Look closer at ${p.title}`}
              onClick={(e) => open(p.no, e.currentTarget)}
              className="block cursor-zoom-in border-0 bg-transparent px-1.5 py-0"
            >
              <div className="rounded-t-lg bg-[#26343D] px-[7px] pt-[7px] pb-[9px]">
                <img
                  src={p.img}
                  alt={p.alt}
                  width={700}
                  height={400}
                  loading="lazy"
                  className="block h-[132px] w-full object-cover"
                  style={{ objectPosition: p.pos }}
                />
              </div>
              <div aria-hidden="true" className="-mx-2.5 h-[9px] rounded-b-lg bg-[#C5CBD0]" />
            </button>
            <p className="m-0 mt-1.5 font-hand text-[19px] text-muted">No. {p.no}</p>
            <h3 className="m-0 -mt-1 text-[19px] leading-tight text-navy">{p.title}</h3>
            <p className="m-0 font-mono text-[13px] text-teal-dark">{p.tag}</p>
            {p.challenge && (
              <p className="m-0 text-[15px] leading-normal">
                <strong>Challenge:</strong> {p.challenge}
              </p>
            )}
            <p className="m-0 text-[15px] leading-normal">
              <strong>Built:</strong> {p.built}
            </p>
            <p className="m-0 flex-1 text-[15px] leading-normal">
              <strong>Result:</strong> {p.result}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(e) => open(p.no, e.currentTarget)}
                className="cursor-pointer border-0 bg-transparent p-0 font-display text-base font-bold text-teal-dark underline-offset-4 hover:underline"
              >
                Look closer →
              </button>
              {p.link && (
                <a href={p.link.href} target="_blank" rel="noopener" className="font-display text-base font-bold">
                  {p.link.label}
                  <span className="sr-only"> (opens in a new tab)</span> ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {project &&
        item &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-4 py-8 md:py-14">
            <div aria-hidden="true" className="fixed inset-0 bg-[rgba(15,44,66,0.6)]" onClick={close} />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="work-dialog-title"
              className="grid-paper relative flex w-full max-w-[880px] flex-col gap-5 border border-rule bg-paper px-5 pt-10 pb-8 text-ink shadow-[0_24px_48px_rgba(15,44,66,0.35)] md:px-10"
            >
              <Tape className="left-1/2 -top-3 w-[110px] -translate-x-1/2 -rotate-3" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="m-0 mb-1 font-mono text-sm text-teal-dark">
                    No. {project.no} / {project.tag}
                  </p>
                  <h3 id="work-dialog-title" className="m-0 text-[30px] leading-[1.15] text-navy">
                    {project.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="h-11 w-11 flex-none cursor-pointer rounded-full border-[1.5px] border-navy bg-white text-[22px] leading-none text-navy"
                >
                  ×
                </button>
              </div>

              {/* Main picture or video */}
              <div className="flex items-center justify-center rounded-md bg-[#26343D] p-2 md:p-3">
                {item.kind === "video" ? (
                  <video
                    key={item.src}
                    src={item.src}
                    poster={item.poster}
                    controls
                    playsInline
                    preload="none"
                    aria-label={item.alt}
                    className="block max-h-[62vh] w-auto max-w-full rounded"
                  />
                ) : (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    className={`block max-h-[62vh] w-auto max-w-full rounded object-contain ${item.portrait ? "" : "md:w-full"}`}
                  />
                )}
              </div>

              {project.media.length > 1 && (
                <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0" aria-label="More pictures">
                  {project.media.map((m, i) => (
                    <li key={m.src}>
                      <button
                        type="button"
                        onClick={() => setShown(i)}
                        aria-pressed={i === shown}
                        aria-label={m.kind === "video" ? `Play video: ${m.alt}` : `Show picture: ${m.alt}`}
                        className={`relative block h-[64px] cursor-pointer overflow-hidden rounded border-2 bg-white p-0 ${
                          i === shown ? "border-teal-dark" : "border-rule"
                        }`}
                      >
                        <img
                          src={m.kind === "video" ? m.poster : m.src}
                          alt=""
                          className={`block h-full object-cover ${m.portrait ? "w-[40px]" : "w-[92px]"}`}
                        />
                        {m.kind === "video" && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center bg-[rgba(15,44,66,0.35)] text-lg text-white"
                          >
                            ▶
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-col gap-2.5">
                {project.challenge && (
                  <p className="m-0 leading-normal">
                    <strong>Challenge:</strong> {project.challenge}
                  </p>
                )}
                <p className="m-0 leading-normal">
                  <strong>Built:</strong> {project.built}
                </p>
                {project.more && <p className="m-0 leading-normal">{project.more}</p>}
                <p className="m-0 leading-normal">
                  <strong>Result:</strong> {project.result}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-dash pt-4">
                <span className="font-hand text-[22px] text-muted">Want something like this built for you?</span>
                <div className="flex flex-wrap gap-3">
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener"
                      className="rounded-md border-[1.5px] border-navy bg-white px-[18px] py-[10.5px] font-display text-[15px] font-bold text-navy no-underline hover:text-navy"
                    >
                      {project.link.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={() => setOpenNo(null)}
                    className="rounded-md bg-navy px-[18px] py-3 font-display text-[15px] font-bold text-cream no-underline hover:text-cream"
                  >
                    {project.link ? "Start a conversation →" : "Ask for a demo →"}
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

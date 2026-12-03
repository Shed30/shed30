// Page banner for the sample sites: heading on the left, photo fading in on the right.
// `bg` is the hex colour the photo fades into, so each site can use its own.

export default function SampleHero({
  title,
  text,
  img,
  alt,
  bg,
  children,
  titleClass,
  textClass = "",
  photoWidth = "md:w-[56%]",
  pad = "py-16 md:py-24",
  eager = true,
  photoClass = "",
}: {
  title: React.ReactNode;
  text?: string;
  img: string;
  alt: string;
  bg: string;
  children?: React.ReactNode;
  titleClass: string;
  textClass?: string;
  photoWidth?: string;
  pad?: string;
  eager?: boolean;
  photoClass?: string; // e.g. "object-top" to keep faces in view
}) {
  return (
    <section className="relative overflow-hidden" style={{ background: bg }}>
      <img
        src={img}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className={`absolute inset-y-0 right-0 h-full w-full object-cover ${photoWidth} ${photoClass}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden md:block"
        style={{ background: `linear-gradient(90deg, ${bg} 0%, ${bg} 45%, ${bg}99 54%, ${bg}00 66%)` }}
      />
      <div aria-hidden="true" className="absolute inset-0 md:hidden" style={{ background: `${bg}D9` }} />
      <div className={`relative mx-auto max-w-[1200px] px-5 md:px-8 ${pad}`}>
        <h1 className={`m-0 max-w-[560px] ${titleClass}`}>{title}</h1>
        {text && <p className={`mt-5 mb-0 max-w-[440px] text-[18px] leading-relaxed ${textClass}`}>{text}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

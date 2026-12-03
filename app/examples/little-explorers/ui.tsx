// Shared pieces for the Little Explorers sample pages.

import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import type { FormStyle } from "@/components/examples/SampleForm";
import { BLOB } from "./data";

export const BTN =
  "inline-block rounded-full bg-[#0F6E6A] px-7 py-3 font-round text-[17px] font-semibold text-white no-underline shadow-[0_4px_0_#0A4F4C] hover:bg-[#0C5D59] hover:text-white";
export const H2 = "m-0 font-round text-[34px] leading-tight font-semibold md:text-[44px]";

export const FORM: FormStyle = {
  form: "rounded-3xl bg-white p-6 shadow-[0_14px_40px_rgba(28,44,91,0.12)] md:p-8",
  label: "font-round text-[15px] font-medium",
  field: "w-full rounded-xl border-2 border-[#E3E8F0] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#3BA7E0]",
  button: "rounded-full bg-[#0F6E6A] px-7 py-3 font-round text-[17px] font-semibold text-white shadow-[0_4px_0_#0A4F4C] hover:bg-[#0C5D59]",
  success: "rounded-3xl border-4 border-[#8CC63F] bg-white p-8 text-center font-round",
};

/** Colourful background shapes for page banners. */
export function Blobs() {
  return (
    <>
      <div aria-hidden="true" className={`absolute -top-10 -left-16 h-40 w-40 bg-[#FFC93C] ${BLOB.a}`} />
      <div aria-hidden="true" className={`absolute top-1/3 -left-20 h-48 w-32 bg-[#3BA7E0] opacity-80 ${BLOB.b}`} />
      <div aria-hidden="true" className={`absolute -right-14 -bottom-16 h-52 w-52 bg-[#F7931E] opacity-90 ${BLOB.c}`} />
      <div aria-hidden="true" className={`absolute right-1/3 -bottom-20 h-36 w-60 bg-[#8CC63F] opacity-80 ${BLOB.a}`} />
    </>
  );
}

export function Sun({ className = "" }: { className?: string }) {
  return <LineIcon name="sun" size={84} stroke={1.4} className={`text-[#FFC93C] ${className}`} />;
}

/** Page banner: heading on the left, photo in a blob on the right. */
export function Hero({
  title,
  text,
  img,
  alt,
  children,
  side,
}: {
  title: React.ReactNode;
  text: string;
  img: string;
  alt: string;
  children?: React.ReactNode;
  side?: React.ReactNode; // replaces the photo, e.g. a login card
}) {
  return (
    <section className="relative overflow-hidden bg-[#FFFCF5]">
      <Blobs />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-14 md:grid-cols-[1fr_1.05fr] md:px-8 md:py-20">
        <div>
          <h1 className="m-0 font-round text-[46px] leading-[1.02] font-semibold md:text-[60px]">{title}</h1>
          <p className="mt-5 mb-0 max-w-[440px] text-[19px] leading-relaxed text-[#3A4870]">{text}</p>
          {children && <div className="mt-8">{children}</div>}
        </div>
        {side ?? (
          <img
            src={img}
            alt={alt}
            className={`block aspect-[5/4] w-full object-cover shadow-[0_20px_50px_rgba(28,44,91,0.18)] ${BLOB.a}`}
          />
        )}
      </div>
    </section>
  );
}

/** Rounded mint panel with icon features. */
export function FeatureRow({ items }: { items: [LineIconName, string, string?][] }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 md:px-8">
      <ul className={`m-0 grid list-none grid-cols-2 gap-6 rounded-[32px] bg-[#DDF3EE] p-0 px-6 py-8 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
        {items.map(([icon, label, sub]) => (
          <li key={label} className="flex flex-col items-center gap-2 text-center">
            <LineIcon name={icon} size={44} stroke={1.6} className="text-[#0F6E6A]" />
            <span className="font-round text-[18px] font-semibold">{label}</span>
            {sub && <span className="max-w-[220px] text-[15px] text-[#3A4870]">{sub}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

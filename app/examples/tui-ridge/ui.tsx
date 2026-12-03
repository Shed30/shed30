// Shared pieces for the Tui Ridge Retreat sample pages.

import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import type { FormStyle } from "@/components/examples/SampleForm";

export const BTN =
  "inline-block rounded-md bg-[#0F5257] px-6 py-3 text-[16px] font-semibold text-white no-underline shadow-sm hover:bg-[#0A3E42] hover:text-white";
export const H2 = "m-0 font-serif text-[34px] leading-tight font-normal md:text-[44px]";

export const FORM: FormStyle = {
  form: "rounded-xl bg-white p-6 shadow-[0_16px_44px_rgba(15,58,61,0.14)] md:p-8",
  label: "text-[14px] font-semibold",
  field: "w-full rounded-md border border-[#D8D3C6] bg-white px-3.5 py-2.5 text-[16px] outline-none focus:border-[#0F5257] focus:ring-2 focus:ring-[#0F5257]/20",
  button: "rounded-md bg-[#0F5257] px-6 py-3 text-[16px] font-semibold text-white hover:bg-[#0A3E42]",
  success: "rounded-xl border-2 border-[#0F5257] bg-white p-8 text-center",
};

/** Hand-drawn style wave that sits along the bottom of a photo. */
export function Wave({ fill = "#FAF8F3" }: { fill?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px block h-[50px] w-full md:h-[80px]">
      <path d="M0 60 C 240 20, 420 90, 720 55 C 1000 20, 1200 70, 1440 35 L1440 90 L0 90 Z" fill={fill} />
      <path d="M0 52 C 240 12, 420 82, 720 47 C 1000 12, 1200 62, 1440 27" fill="none" stroke="#C9B9A0" strokeWidth="1" opacity="0.7" />
      <path d="M0 44 C 240 4, 420 74, 720 39 C 1000 4, 1200 54, 1440 19" fill="none" stroke="#C9B9A0" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

/** Full-width photo banner with the text over a soft light wash on the left. */
export function Hero({
  title,
  text,
  img,
  alt,
  children,
  tall,
}: {
  title: React.ReactNode;
  text: string;
  img: string;
  alt: string;
  children?: React.ReactNode;
  tall?: boolean;
}) {
  return (
    <section className="relative overflow-hidden">
      <img src={img} alt={alt} className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[58%]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,#FAF8F3_0%,#FAF8F3_43%,rgba(250,248,243,0.55)_52%,rgba(250,248,243,0)_64%)] max-md:bg-[rgba(250,248,243,0.84)]"
      />
      <div className={`relative mx-auto max-w-[1200px] px-5 md:px-8 ${tall ? "pt-24 pb-36 md:pt-36 md:pb-48" : "pt-16 pb-28 md:pt-24 md:pb-36"}`}>
        <h1 className="m-0 max-w-[520px] font-serif text-[46px] leading-[1.02] font-normal md:text-[66px]">{title}</h1>
        <p className="mt-5 mb-0 max-w-[400px] text-[19px] leading-relaxed">{text}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
      <Wave />
    </section>
  );
}

export function IconRow({ items }: { items: [LineIconName, string, string][] }) {
  return (
    <ul className={`mx-auto m-0 grid max-w-[1200px] list-none grid-cols-2 gap-y-8 p-0 px-5 py-10 md:px-8 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
      {items.map(([icon, label, sub]) => (
        <li key={label} className="flex flex-col items-center gap-1.5 px-3 text-center">
          <LineIcon name={icon} size={40} stroke={1.3} className="text-[#1E2B2C]" />
          <span className="mt-1 text-[17px] font-semibold">{label}</span>
          <span className="max-w-[220px] text-[14px] text-[#5C6767]">{sub}</span>
        </li>
      ))}
    </ul>
  );
}

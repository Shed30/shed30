// Shared pieces for The Flower Room sample pages.

import LineIcon, { type LineIconName } from "@/components/examples/LineIcon";
import type { FormStyle } from "@/components/examples/SampleForm";

export const BTN =
  "inline-block rounded-md bg-[#8B4A56] px-6 py-3 text-[16px] font-semibold text-white no-underline shadow-sm hover:bg-[#743B46] hover:text-white";
export const H2 = "m-0 font-serif text-[34px] leading-tight font-normal italic md:text-[42px]";

export const FORM: FormStyle = {
  form: "rounded-xl bg-white p-6 shadow-[0_12px_40px_rgba(94,47,57,0.12)] md:p-8",
  label: "text-[14px] font-semibold",
  field: "w-full rounded-md border border-[#E2D3CC] bg-[#FFFDFB] px-3.5 py-2.5 text-[16px] outline-none focus:border-[#8B4A56] focus:ring-2 focus:ring-[#8B4A56]/20",
  button: "rounded-md bg-[#8B4A56] px-6 py-3 text-[16px] font-semibold text-white hover:bg-[#743B46]",
  success: "rounded-xl border-2 border-[#8B4A56] bg-white p-8 text-center",
};

/** Soft page banner: text on the left, photo fading in on the right. */
export function Hero({
  title,
  text,
  img,
  alt,
  children,
  big,
}: {
  title: React.ReactNode;
  text: string;
  img: string;
  alt: string;
  children?: React.ReactNode;
  big?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-[#F6ECE6]">
      <img src={img} alt={alt} className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[55%]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,#F6ECE6_0%,#F6ECE6_46%,rgba(246,236,230,0.55)_56%,rgba(246,236,230,0)_68%)] max-md:bg-[rgba(246,236,230,0.82)]"
      />
      <div className={`relative mx-auto max-w-[1200px] px-5 md:px-8 ${big ? "py-20 md:py-32" : "py-16 md:py-24"}`}>
        <h1 className={`m-0 max-w-[560px] font-serif leading-[1.05] font-normal italic ${big ? "text-[46px] md:text-[64px]" : "text-[42px] md:text-[56px]"}`}>
          {title}
        </h1>
        <p className="mt-5 mb-0 max-w-[430px] text-[18px] leading-relaxed">{text}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

/** Row of icons with short labels, as used under the heroes. */
export function IconRow({ items }: { items: [LineIconName, string, string?][] }) {
  return (
    <section className="border-b border-[#EADCD5] bg-[#FBF7F3]">
      <ul className={`mx-auto m-0 grid max-w-[1200px] list-none grid-cols-2 p-0 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
        {items.map(([icon, label, sub]) => (
          <li key={label} className="flex flex-col items-center gap-2 border-[#EADCD5] px-4 py-8 text-center md:border-r md:last:border-r-0">
            <LineIcon name={icon} size={38} stroke={1.3} className="text-[#8B4A56]" />
            <span className="text-[17px] font-semibold">{label}</span>
            {sub && <span className="max-w-[220px] text-[14px] text-[#6E5A5D]">{sub}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

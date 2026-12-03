import { BASE } from "./data";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <a href={BASE} className="flex items-center gap-2.5 no-underline hover:opacity-90">
      <svg aria-hidden="true" width="58" height="30" viewBox="0 0 58 30" fill="none" strokeLinecap="round">
        <path d="M2 22 C 12 4, 30 2, 40 12 C 32 8, 22 10, 16 20" stroke={light ? "#FFFFFF" : "#12344D"} strokeWidth="4" />
        <path d="M10 26 C 22 14, 40 12, 56 20" stroke="#1C9AA8" strokeWidth="3.5" />
      </svg>
      <span className={`font-serif text-[24px] leading-[0.95] ${light ? "text-white" : "text-[#12344D]"}`}>
        Coastal
        <br />
        Realty
      </span>
    </a>
  );
}

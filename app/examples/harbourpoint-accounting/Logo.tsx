import { BASE } from "./data";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <a href={BASE} className="flex items-center gap-2.5 no-underline hover:opacity-90">
      <svg aria-hidden="true" width="44" height="40" viewBox="0 0 44 40">
        <path d="M20 2 L20 30 L4 30 Z" fill={light ? "#9CC6F2" : "#0E5BB5"} />
        <path d="M23 8 L23 30 L36 30 Z" fill={light ? "#FFFFFF" : "#0D3B78"} />
        <path d="M2 34 C 12 30, 30 38, 42 32" stroke={light ? "#9CC6F2" : "#0E5BB5"} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
      <span className="font-display leading-[1.05]">
        <span className={`block text-[22px] font-extrabold ${light ? "text-white" : "text-[#0D3B78]"}`}>HarbourPoint</span>
        <span className={`block text-[18px] font-medium ${light ? "text-[#9CC6F2]" : "text-[#0E5BB5]"}`}>Accounting</span>
      </span>
    </a>
  );
}

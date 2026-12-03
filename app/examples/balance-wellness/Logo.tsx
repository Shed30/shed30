import { BASE } from "./data";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <a href={BASE} className={`flex items-center gap-2.5 no-underline hover:opacity-90 ${light ? "text-[#F5F2EA]" : "text-[#2E3A2B]"}`}>
      <svg aria-hidden="true" width="36" height="34" viewBox="0 0 36 34" fill="none">
        <path d="M18 32 C18 20, 14 10, 4 4 C4 16, 9 26, 18 32 Z" fill="#8FAE7E" />
        <path d="M18 32 C18 20, 22 10, 32 4 C32 16, 27 26, 18 32 Z" fill="#5E8A54" />
        <path d="M18 32 C18 22, 18 12, 18 6" stroke={light ? "#F5F2EA" : "#3F6B3A"} strokeWidth="1.2" />
      </svg>
      <span className="font-serif leading-[1.05]">
        <span className="block text-[25px]">Balance</span>
        <span className="block text-[14px]">Health &amp; Wellness</span>
      </span>
    </a>
  );
}

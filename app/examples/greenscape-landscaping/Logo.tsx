import { BASE } from "./data";

export default function Logo() {
  return (
    <a href={BASE} className="flex items-center gap-2.5 text-white no-underline hover:text-white">
      <svg aria-hidden="true" width="38" height="36" viewBox="0 0 38 36">
        <path d="M19 34 C19 22, 12 10, 2 6 C2 20, 8 30, 19 34 Z" fill="#7BBF3A" />
        <path d="M19 34 C19 22, 26 10, 36 6 C36 20, 30 30, 19 34 Z" fill="#4E9A2A" />
        <path d="M19 34 C19 24, 19 12, 19 2 C14 10, 14 22, 19 34 Z" fill="#A6D86A" />
      </svg>
      <span className="font-display leading-none">
        <span className="block text-[22px] font-extrabold">GreenScape</span>
        <span className="mt-1 block text-[11px] font-semibold tracking-[0.3em] text-white/80">LANDSCAPING</span>
      </span>
    </a>
  );
}

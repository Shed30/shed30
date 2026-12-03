import { BASE } from "./data";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <a href={BASE} className="flex items-center gap-2.5 no-underline hover:opacity-90">
      <svg aria-hidden="true" width="56" height="36" viewBox="0 0 56 36">
        <path d="M12 34 C4 34, 1 28, 4 23 C2 16, 9 11, 15 14 C17 6, 27 3, 33 9 C40 4, 51 9, 49 18 C55 21, 54 34, 45 34 Z" fill="#3BA7E0" />
        <path d="M14 34 C9 34, 7 30, 9 27 C8 23, 13 20, 17 22 C19 17, 26 16, 29 20 C33 17, 40 20, 39 26 C43 27, 42 34, 37 34 Z" fill="#1E5FA8" opacity="0.55" />
      </svg>
      <span className="font-round leading-[1.05]">
        <span className={`block text-[22px] font-semibold ${light ? "text-white" : "text-[#1C2C5B]"}`}>Little Explorers</span>
        <span className={`block text-[17px] font-medium ${light ? "text-[#CDEAF8]" : "text-[#1E7FC1]"}`}>Early Learning</span>
      </span>
    </a>
  );
}

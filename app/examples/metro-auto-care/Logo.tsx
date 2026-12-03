import { BASE } from "./data";

export default function Logo() {
  return (
    <a href={BASE} className="flex items-center gap-2.5 text-white no-underline hover:text-white">
      <svg aria-hidden="true" width="34" height="26" viewBox="0 0 34 26" fill="#E21F26">
        <path d="M9 0 H17 L8 26 H0 Z" />
        <path d="M24 0 H32 L23 26 H15 Z" />
      </svg>
      <span className="font-display text-[23px] font-extrabold tracking-tight">Metro Auto Care</span>
    </a>
  );
}

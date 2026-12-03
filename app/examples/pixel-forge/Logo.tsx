import { BASE } from "./data";

export default function Logo() {
  return (
    <a href={BASE} className="flex items-center gap-2.5 text-white no-underline hover:text-white">
      <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40">
        <defs>
          <linearGradient id="pf-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B04DFF" />
            <stop offset="1" stopColor="#2D7BFF" />
          </linearGradient>
        </defs>
        <path d="M10 2 H38 L30 22 H18 L14 38 H2 Z" fill="url(#pf-g)" />
        <path d="M20 8 H29 L26 16 H17 Z" fill="#0E0B1F" />
      </svg>
      <span className="font-display leading-[1.05]">
        <span className="block text-[21px] font-extrabold">Pixel Forge</span>
        <span className="block text-[14px] font-medium text-white/80">Creative Media</span>
      </span>
    </a>
  );
}

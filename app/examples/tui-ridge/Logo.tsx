import { BASE } from "./data";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <a href={BASE} className={`flex items-center gap-2.5 no-underline hover:opacity-90 ${light ? "text-white" : "text-[#1E2B2C]"}`}>
      <svg aria-hidden="true" width="54" height="30" viewBox="0 0 54 30" fill="none" strokeLinecap="round">
        <path d="M2 26 C16 22, 32 14, 52 4" stroke={light ? "#E9C9A8" : "#8A5A3C"} strokeWidth="1.6" />
        {[
          [14, 21, -30],
          [24, 16, -25],
          [34, 11, -20],
          [44, 7, -15],
        ].map(([x, y, r], i) => (
          <g key={i} fill={i % 2 ? "#B86A4B" : light ? "#E9C9A8" : "#8A5A3C"}>
            <ellipse cx={x} cy={y - 5} rx="5" ry="1.8" transform={`rotate(${r - 20} ${x} ${y - 5})`} />
            <ellipse cx={x + 2} cy={y + 4} rx="5" ry="1.8" transform={`rotate(${r + 25} ${x + 2} ${y + 4})`} />
          </g>
        ))}
      </svg>
      <span className="font-serif text-[24px] leading-none md:text-[27px]">Tui Ridge Retreat</span>
    </a>
  );
}

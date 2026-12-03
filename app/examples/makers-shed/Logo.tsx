import { BASE } from "./data";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <a href={BASE} className={`flex items-center gap-1 no-underline hover:opacity-90 ${light ? "text-[#F6F1E6]" : "text-[#1F2A1F]"}`}>
      <svg aria-hidden="true" width="34" height="44" viewBox="0 0 34 44" fill="none">
        <path d="M6 42 C10 28, 18 14, 30 2" stroke="#5E7F52" strokeWidth="1.5" strokeLinecap="round" />
        {[
          [11, 32],
          [16, 22],
          [22, 13],
        ].map(([x, y], i) => (
          <g key={i} fill="#7FA06F">
            <ellipse cx={x - 5} cy={y} rx="5.5" ry="2.4" transform={`rotate(-35 ${x - 5} ${y})`} />
            <ellipse cx={x + 4} cy={y + 3} rx="5.5" ry="2.4" transform={`rotate(30 ${x + 4} ${y + 3})`} />
          </g>
        ))}
      </svg>
      <span className="font-hand text-[38px] leading-none font-bold">The Maker&apos;s Shed</span>
    </a>
  );
}

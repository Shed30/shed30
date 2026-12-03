import { BASE } from "./data";

export default function Logo({ light }: { light?: boolean }) {
  return (
    <a href={BASE} className={`flex items-center gap-2 no-underline ${light ? "text-[#F8F1EC]" : "text-[#7A3E4A]"} hover:opacity-90`}>
      <svg aria-hidden="true" width="40" height="44" viewBox="0 0 40 44" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M6 42 C14 30, 22 18, 34 4" />
        {[
          [12, 31, -40],
          [17, 24, -30],
          [22, 17, -25],
          [27, 11, -20],
        ].map(([x, y, r], i) => (
          <g key={i}>
            <ellipse cx={x - 4} cy={y - 2} rx="5" ry="2" transform={`rotate(${r} ${x - 4} ${y - 2})`} />
            <ellipse cx={x + 3} cy={y + 2} rx="5" ry="2" transform={`rotate(${r + 70} ${x + 3} ${y + 2})`} />
          </g>
        ))}
      </svg>
      <span className="whitespace-nowrap font-script text-[28px] leading-none sm:text-[34px] md:text-[38px]">The Flower Room</span>
    </a>
  );
}


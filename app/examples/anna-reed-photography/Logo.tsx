import { BASE } from "./data";

export default function Logo() {
  return (
    <a href={BASE} className="block text-white no-underline hover:text-white">
      <span className="block font-script text-[36px] leading-none">Anna Reed</span>
      <span className="block pl-1 text-[10px] tracking-[0.42em] text-white/80">PHOTOGRAPHY</span>
    </a>
  );
}

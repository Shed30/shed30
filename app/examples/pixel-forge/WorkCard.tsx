import { BASE, work } from "./data";

export default function WorkCard({ w }: { w: (typeof work)[number] }) {
  const inner = (
    <>
      <img src={w.img} alt={w.title} loading="lazy" className="block aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pt-12 pb-3">
        <h3 className="m-0 font-display text-[19px] font-extrabold">{w.title}</h3>
        <p className="m-0 text-[14px] text-white/75">{w.label}</p>
      </div>
    </>
  );
  const cls = "group relative block overflow-hidden rounded-lg border border-white/10 text-white no-underline hover:text-white";
  return w.slug ? (
    <a href={`${BASE}/work/${w.slug}`} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

import LineIcon from "@/components/examples/LineIcon";
import { BASE, type Project } from "../data";
import { Hero } from "../ui";

export default function ProjectPage({ p }: { p: Project }) {
  return (
    <>
      <Hero title={p.title} img={p.hero} alt={`Still from ${p.title}`}>
        <nav aria-label="Breadcrumb" className="-mt-2 mb-4 text-[14px] text-white/70">
          <a href={`${BASE}/work`} className="text-white/70 hover:text-white">
            Work
          </a>{" "}
          › {p.title}
        </nav>
        <div className="flex flex-wrap gap-2">
          {p.tags.map((t, i) => (
            <span
              key={t}
              className={`rounded-full px-4 py-1 font-display text-[14px] font-bold ${i === 0 ? "bg-gradient-to-r from-[#9333EA] to-[#C026D3]" : "border border-white/40"}`}
            >
              {t}
            </span>
          ))}
        </div>
        <p className="mt-5 mb-0 max-w-[440px] text-[18px] leading-relaxed text-white/85">{p.intro}</p>
        <ul className="m-0 mt-6 list-none space-y-2 p-0 text-[16px]">
          {p.facts.map(([icon, t]) => (
            <li key={t} className="flex items-center gap-3">
              <LineIcon name={icon} size={20} className="text-[#C084FC]" /> {t}
            </li>
          ))}
        </ul>
      </Hero>
      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {p.stills.map((s, i) => (
            <img key={s} src={s} alt={`${p.title} still ${i + 1}`} loading="lazy" className="block aspect-[16/10] w-full rounded-lg border border-white/10 object-cover" />
          ))}
        </div>
        <div className="mt-10 border-l-4 border-[#A855F7] pl-6">
          <h2 className="m-0 font-display text-[26px] font-extrabold">The Story</h2>
          <p className="m-0 mt-2 max-w-[760px] text-[18px] leading-relaxed text-white/85">{p.story}</p>
        </div>
      </section>
    </>
  );
}

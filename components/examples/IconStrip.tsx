import LineIcon, { type LineIconName } from "./LineIcon";

// A row of icons with labels for the sample sites.

export default function IconStrip({
  items,
  iconClass,
  className = "",
  labelClass = "text-[17px] font-semibold",
  subClass = "text-[14px] opacity-75",
  divider = "",
}: {
  items: [LineIconName, string, string?][];
  iconClass: string;
  className?: string;
  labelClass?: string;
  subClass?: string;
  divider?: string; // e.g. "md:border-r border-white/10"
}) {
  const cols = items.length === 5 ? "md:grid-cols-5" : items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4";
  return (
    <ul className={`mx-auto m-0 grid max-w-[1200px] list-none grid-cols-2 gap-y-6 p-0 px-5 py-9 md:px-8 ${cols} ${className}`}>
      {items.map(([icon, label, sub]) => (
        <li key={label} className={`flex flex-col items-center gap-2 px-3 text-center last:border-r-0 ${divider}`}>
          <LineIcon name={icon} size={40} stroke={1.5} className={iconClass} />
          <span className={labelClass}>{label}</span>
          {sub && <span className={`max-w-[220px] ${subClass}`}>{sub}</span>}
        </li>
      ))}
    </ul>
  );
}

// Line icons for the Ridgeview Builders sample site.

type Name = "house" | "hammer" | "layers" | "tools" | "team" | "shield" | "leaf" | "phone" | "mail" | "pin" | "clock" | "check";

const PATHS: Record<Name, React.ReactNode> = {
  house: (
    <>
      <path d="M4 15 L20 4 L36 15" />
      <path d="M8 13 V35 H32 V13" />
      <path d="M17 35 V24 H23 V35" />
    </>
  ),
  hammer: (
    <>
      <path d="M8 34 L24 18" />
      <path d="M20 10 L28 4 L36 12 L30 18 Z" />
      <path d="M22 14 L26 18" />
    </>
  ),
  layers: (
    <>
      <path d="M20 5 L36 13 L20 21 L4 13 Z" />
      <path d="M4 20 L20 28 L36 20" />
      <path d="M4 27 L20 35 L36 27" />
    </>
  ),
  tools: (
    <>
      <path d="M6 34 L22 18" />
      <path d="M26 6 A7 7 0 0 0 22 18 L28 24 L34 18 L28 12 A7 7 0 0 0 26 6" />
      <path d="M8 6 L18 16 M14 6 L6 14 M24 24 L34 34" />
    </>
  ),
  team: (
    <>
      <circle cx="20" cy="12" r="5" />
      <circle cx="9" cy="16" r="4" />
      <circle cx="31" cy="16" r="4" />
      <path d="M11 33 C11 24, 29 24, 29 33" />
      <path d="M2 31 C2 25, 8 23, 12 25 M38 31 C38 25, 32 23, 28 25" />
    </>
  ),
  shield: (
    <>
      <path d="M20 4 L34 9 V19 C34 28, 27 33, 20 36 C13 33, 6 28, 6 19 V9 Z" />
      <path d="M13 20 L18 25 L27 15" />
    </>
  ),
  leaf: (
    <>
      <path d="M8 32 C8 16, 18 8, 34 6 C34 22, 26 32, 8 32 Z" />
      <path d="M8 32 L24 16" />
    </>
  ),
  phone: <path d="M10 4 H16 L19 12 L15 15 C17 20, 20 23, 25 25 L28 21 L36 24 V30 C36 33, 33 36, 30 35 C17 33, 7 23, 5 10 C4 7, 7 4, 10 4 Z" />,
  mail: (
    <>
      <rect x="4" y="9" width="32" height="22" rx="2" />
      <path d="M4 11 L20 22 L36 11" />
    </>
  ),
  pin: (
    <>
      <path d="M20 36 C12 26, 8 20, 8 15 A12 12 0 0 1 32 15 C32 20, 28 26, 20 36 Z" />
      <circle cx="20" cy="15" r="4" />
    </>
  ),
  clock: (
    <>
      <circle cx="20" cy="20" r="15" />
      <path d="M20 11 V20 L26 24" />
    </>
  ),
  check: <path d="M6 21 L15 30 L34 10" />,
};

export default function Icon({ name, size = 40, className = "" }: { name: Name; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {PATHS[name]}
    </svg>
  );
}

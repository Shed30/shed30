// Simple line icons shared by the sample sites. They take the colour of the text around them.

export type LineIconName =
  | "flower"
  | "rings"
  | "gift"
  | "van"
  | "diamond"
  | "bouquet"
  | "table"
  | "sprout"
  | "heart"
  | "mountain"
  | "bird"
  | "people"
  | "calendar"
  | "check"
  | "wifi"
  | "feather"
  | "star"
  | "sun"
  | "rainbow"
  | "butterfly"
  | "tree"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "cart"
  | "lock"
  | "user"
  | "bed"
  | "leaf"
  | "spiral"
  | "instagram"
  | "facebook"
  | "wrench"
  | "gear"
  | "tyre"
  | "battery"
  | "snowflake"
  | "clipboard"
  | "shield"
  | "camera"
  | "image"
  | "lotus"
  | "chart"
  | "cloud"
  | "coins"
  | "handshake"
  | "doc"
  | "refresh"
  | "jug"
  | "calculator"
  | "sunrise"
  | "youtube"
  | "pinterest"
  | "layers";

const P: Record<LineIconName, React.ReactNode> = {
  flower: (
    <>
      <circle cx="12" cy="9" r="2.5" />
      <path d="M12 6.5 C10 3, 14 3, 12 6.5 M14.5 9 C18 7, 18 11, 14.5 9 M12 11.5 C14 15, 10 15, 12 11.5 M9.5 9 C6 11, 6 7, 9.5 9" />
      <path d="M12 12 V21 M12 17 C9 16, 8 14, 8 14 M12 18 C15 17, 16 15, 16 15" />
    </>
  ),
  rings: (
    <>
      <circle cx="9" cy="14" r="5" />
      <circle cx="15" cy="14" r="5" />
      <path d="M8 5 L10 3 L12 5 L10 7 Z" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="9" width="16" height="11" />
      <path d="M3 9 H21 V6 H3 Z M12 6 V20" />
      <path d="M12 6 C10 2, 6 4, 8 6 M12 6 C14 2, 18 4, 16 6" />
    </>
  ),
  van: (
    <>
      <path d="M2 6 H14 V16 H2 Z M14 9 H18 L21 12 V16 H14" />
      <circle cx="6" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  diamond: (
    <>
      <path d="M6 4 H18 L22 9 L12 21 L2 9 Z" />
      <path d="M2 9 H22 M9 4 L7.5 9 L12 21 L16.5 9 L15 4" />
    </>
  ),
  bouquet: (
    <>
      <circle cx="9" cy="7" r="2.5" />
      <circle cx="15" cy="7" r="2.5" />
      <circle cx="12" cy="4.5" r="2.5" />
      <path d="M8 11 L12 21 L16 11 Z M10 16 H14" />
    </>
  ),
  table: (
    <>
      <path d="M3 12 H21 M5 12 V20 M19 12 V20" />
      <path d="M7 12 V8 M12 12 V7 M17 12 V8" />
      <path d="M7 6 V5 M12 5 V3.5 M17 6 V5" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21 V11" />
      <path d="M12 11 C12 6, 8 4, 4 4 C4 8, 7 11, 12 11 Z" />
      <path d="M12 13 C12 9, 15 7, 20 7 C20 11, 17 13, 12 13 Z" />
    </>
  ),
  heart: <path d="M12 20 C5 15, 3 11, 3 8 A4.5 4.5 0 0 1 12 6 A4.5 4.5 0 0 1 21 8 C21 11, 19 15, 12 20 Z" />,
  mountain: (
    <>
      <path d="M2 19 L9 7 L13 13 L16 9 L22 19 Z" />
      <path d="M7.5 9.5 L9 11 L10.5 9.5" />
    </>
  ),
  bird: (
    <>
      <path d="M4 18 C8 18, 10 16, 11 12 C12 8, 15 6, 18 7 L21 6 L19 9 C19 14, 15 18, 9 19 Z" />
      <path d="M11 19 L10 22 M14 18 L14 22" />
      <circle cx="17" cy="8.5" r="0.6" fill="currentColor" />
    </>
  ),
  people: (
    <>
      <circle cx="12" cy="7" r="3" />
      <circle cx="5.5" cy="9" r="2.3" />
      <circle cx="18.5" cy="9" r="2.3" />
      <path d="M6.5 20 C6.5 14, 17.5 14, 17.5 20 M1.5 18.5 C1.5 14.5, 5 13.5, 7 14.5 M22.5 18.5 C22.5 14.5, 19 13.5, 17 14.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10 H21 M8 3 V7 M16 3 V7" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M7.5 12.5 L10.5 15.5 L16.5 9" />
    </>
  ),
  wifi: (
    <>
      <path d="M2 9 C8 3.5, 16 3.5, 22 9 M5 12.5 C9 9, 15 9, 19 12.5 M8.5 16 C10.5 14.5, 13.5 14.5, 15.5 16" />
      <circle cx="12" cy="19" r="1" fill="currentColor" />
    </>
  ),
  feather: (
    <>
      <path d="M20 4 C12 4, 6 9, 6 17 L6 20 L9 20 C16 20, 20 13, 20 4 Z" />
      <path d="M4 22 L15 9" />
    </>
  ),
  star: <path d="M12 3 L14.7 8.6 L21 9.3 L16.3 13.6 L17.6 20 L12 16.8 L6.4 20 L7.7 13.6 L3 9.3 L9.3 8.6 Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2 V4.5 M12 19.5 V22 M2 12 H4.5 M19.5 12 H22 M4.9 4.9 L6.7 6.7 M17.3 17.3 L19.1 19.1 M4.9 19.1 L6.7 17.3 M17.3 6.7 L19.1 4.9" />
    </>
  ),
  rainbow: (
    <>
      <path d="M2 18 A10 10 0 0 1 22 18" />
      <path d="M5.5 18 A6.5 6.5 0 0 1 18.5 18" />
      <path d="M9 18 A3 3 0 0 1 15 18" />
    </>
  ),
  butterfly: (
    <>
      <path d="M12 7 V19" />
      <path d="M12 10 C9 4, 3 4, 3 9 C3 13, 9 13, 12 11 Z M12 10 C15 4, 21 4, 21 9 C21 13, 15 13, 12 11 Z" />
      <path d="M12 12 C10 15, 6 16, 6 19 C9 20, 11 17, 12 14 M12 12 C14 15, 18 16, 18 19 C15 20, 13 17, 12 14" />
    </>
  ),
  tree: (
    <>
      <path d="M12 22 V13" />
      <path d="M12 3 C7 3, 5 7, 6.5 10 C4 12, 6 16, 9.5 15 C10.5 16.5, 13.5 16.5, 14.5 15 C18 16, 20 12, 17.5 10 C19 7, 17 3, 12 3 Z" />
    </>
  ),
  phone: (
    <path d="M5 3 H8.5 L10 8 L7.8 9.5 C9 12, 12 15, 14.5 16.2 L16 14 L21 15.5 V19 C21 20.5, 19.5 21.5, 18 21 C10.5 19.5, 4.5 13.5, 3 6 C2.6 4.5, 3.5 3, 5 3 Z" />
  ),
  mail: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
      <path d="M2.5 6.5 L12 13.5 L21.5 6.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 22 C7 16, 5 12.5, 5 9.5 A7 7 0 0 1 19 9.5 C19 12.5, 17 16, 12 22 Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7 V12 L15.5 14.5" />
    </>
  ),
  cart: (
    <>
      <path d="M2 3 H5 L7.5 15 H18.5 L21 6.5 H6" />
      <circle cx="9" cy="19.5" r="1.5" />
      <circle cx="17" cy="19.5" r="1.5" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10.5" rx="2" />
      <path d="M8 10.5 V7 A4 4 0 0 1 16 7 V10.5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21 C4 15, 20 15, 20 21" />
    </>
  ),
  bed: (
    <>
      <path d="M2 19 V6 M2 15 H22 V19 M22 15 V12 C22 10.5, 21 9.5, 19.5 9.5 H10 V15" />
      <circle cx="6" cy="11.5" r="2" />
    </>
  ),
  leaf: (
    <>
      <path d="M4 20 C4 10, 10 4, 20 4 C20 14, 14 20, 4 20 Z" />
      <path d="M4 20 L14 10" />
    </>
  ),
  spiral: <path d="M12 12 C12 11, 13.5 11, 13.5 12 C13.5 14, 10 14, 10 12 C10 9, 15.5 9, 15.5 12 C15.5 16, 8 16, 8 12 C8 7, 17.5 7, 17.5 12 C17.5 18, 6 18, 6 12 C6 5, 19.5 5, 19.5 12" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" />
    </>
  ),
  facebook: <path d="M14 21 V13 H17 L17.5 9.5 H14 V7.5 C14 6.5, 14.5 6, 15.5 6 H17.5 V3 C16.5 2.9, 15.5 2.8, 14.5 2.8 C12 2.8, 10.5 4.3, 10.5 7 V9.5 H7.5 V13 H10.5 V21" />,
  wrench: <path d="M14.5 3.5 A5 5 0 0 0 9.8 10.3 L3.5 16.6 A2 2 0 0 0 6.4 19.5 L12.7 13.2 A5 5 0 0 0 19.5 8.5 L16.6 11 L13.5 10.5 L13 7.4 Z" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5 L13.6 5.2 L16.7 4.4 L17.2 7.5 L20.2 8.6 L19 11.5 L21 14 L18.3 15.6 L18.5 18.8 L15.4 18.6 L13.6 21.2 L12 19 L10.4 21.2 L8.6 18.6 L5.5 18.8 L5.7 15.6 L3 14 L5 11.5 L3.8 8.6 L6.8 7.5 L7.3 4.4 L10.4 5.2 Z" />
    </>
  ),
  tyre: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5 V8 M12 16 V21.5 M2.5 12 H8 M16 12 H21.5" />
    </>
  ),
  battery: (
    <>
      <rect x="2.5" y="7" width="19" height="13" rx="1.5" />
      <path d="M6 7 V4.5 H9 V7 M15 7 V4.5 H18 V7 M5.5 13.5 H9.5 M15.5 11.5 V15.5 M13.5 13.5 H17.5" />
    </>
  ),
  snowflake: (
    <path d="M12 2 V22 M3.3 7 L20.7 17 M3.3 17 L20.7 7 M9.5 3.5 L12 6 L14.5 3.5 M9.5 20.5 L12 18 L14.5 20.5 M3.5 10.5 L6.8 9.5 L5.8 6.2 M18.2 17.8 L17.2 14.5 L20.5 13.5 M3.5 13.5 L6.8 14.5 L5.8 17.8 M18.2 6.2 L17.2 9.5 L20.5 10.5" />
  ),
  clipboard: (
    <>
      <rect x="4.5" y="4" width="15" height="17.5" rx="1.5" />
      <path d="M9 4 V2.5 H15 V4 M8 9.5 H16 M8 13 H16 M8 16.5 H13" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.5 L20 5.5 V11.5 C20 16.5, 16.5 19.5, 12 21.5 C7.5 19.5, 4 16.5, 4 11.5 V5.5 Z" />
      <path d="M8.5 12 L11 14.5 L15.5 9.5" />
    </>
  ),
  camera: (
    <>
      <path d="M3 7.5 H7.5 L9 5 H15 L16.5 7.5 H21 V19.5 H3 Z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 17 L9 11 L13 15 L16 12 L21 17" />
      <circle cx="16" cy="8.5" r="1.5" />
    </>
  ),
  lotus: (
    <>
      <path d="M12 19 C9 16, 9 10, 12 5 C15 10, 15 16, 12 19 Z" />
      <path d="M12 19 C8 19, 4 16, 3 11 C7 11, 10 14, 12 19 Z M12 19 C16 19, 20 16, 21 11 C17 11, 14 14, 12 19 Z" />
    </>
  ),
  chart: <path d="M3 21 H21 M6 17 V12 M10.5 17 V8 M15 17 V10 M19.5 17 V5" />,
  cloud: <path d="M7 19 A4.5 4.5 0 0 1 6.5 10 A6 6 0 0 1 18 9 A4.8 4.8 0 0 1 17.5 19 Z" />,
  coins: (
    <>
      <ellipse cx="9" cy="6" rx="6" ry="2.5" />
      <path d="M3 6 V10 C3 11.4, 5.7 12.5, 9 12.5 C12.3 12.5, 15 11.4, 15 10 V6" />
      <path d="M3 10 V14 C3 15.4, 5.7 16.5, 9 16.5 M9 12.5 V12.5" />
      <ellipse cx="15" cy="14" rx="6" ry="2.5" />
      <path d="M9 14 V18 C9 19.4, 11.7 20.5, 15 20.5 C18.3 20.5, 21 19.4, 21 18 V14" />
    </>
  ),
  handshake: (
    <path d="M2 11 L6 7 L10 8.5 L13 7 L17 7 L22 11 M2 11 L5.5 14.5 M22 11 L17.5 15.5 C16.5 16.5, 15 16.5, 14 15.5 L13 16.5 C12 17.5, 10.5 17.5, 9.5 16.5 L5.5 14.5 M10 8.5 L8 11 C9 12, 10.5 12, 11.5 11 L13 9.5 L17.5 13.5" />
  ),
  doc: (
    <>
      <path d="M6 2.5 H14.5 L19 7 V21.5 H6 Z M14.5 2.5 V7 H19" />
      <path d="M9 11.5 H16 M9 15 H16 M9 18.5 H13" />
    </>
  ),
  refresh: <path d="M20 8 A8.5 8.5 0 0 0 4.5 9 M4 4 V9 H9 M4 16 A8.5 8.5 0 0 0 19.5 15 M20 20 V15 H15" />,
  jug: <path d="M8 3 H16 L15 6 C18 8, 18.5 13, 17 17 C16 20, 14 21, 12 21 C10 21, 8 20, 7 17 C5.5 13, 6 8, 9 6 Z" />,
  calculator: (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="1.5" />
      <rect x="8" y="5.5" width="8" height="3.5" />
      <path d="M8.5 12.5 H9.5 M12 12.5 H13 M15 12.5 H15.5 M8.5 15.5 H9.5 M12 15.5 H13 M15 15.5 V18.5 M8.5 18.5 H9.5 M12 18.5 H13" />
    </>
  ),
  sunrise: <path d="M3 18 H21 M6.5 18 A5.5 5.5 0 0 1 17.5 18 M12 4 V8 M4.5 10.5 L6.5 12 M19.5 10.5 L17.5 12 M8 21 H16" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9 L15 12 L10 15 Z" />
    </>
  ),
  pinterest: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M11 9 C13 7.5, 16 8.5, 15.5 11.5 C15 14, 12.5 14.5, 11 13 M11.8 10 L9.5 20" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 L21 8 L12 13 L3 8 Z" />
      <path d="M3 12 L12 17 L21 12 M3 16 L12 21 L21 16" />
    </>
  ),
};

export default function LineIcon({
  name,
  size = 32,
  stroke = 1.6,
  className = "",
}: {
  name: LineIconName;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {P[name]}
    </svg>
  );
}

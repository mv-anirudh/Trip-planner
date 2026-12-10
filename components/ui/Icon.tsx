import type { SVGProps } from "react";

/** One drawn icon set: 24px grid, 2px rounded strokes. Brand marks (WhatsApp, Instagram, YouTube) are filled. */
const paths = {
  days: <><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  budget: <path d="M7 4.5h11M7 9h11M7 4.5c6.5 0 6.5 9 0 9H8l8 7" />,
  season: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>,
  difficulty: <path d="M2.5 19.5 9 8l4 7 2.5-4 6 8.5z" />,
  altitude: <><path d="M2.5 19.5 9 8l4 7 2.5-4 6 8.5z" /><path d="m7.4 10.8 1.6 1.2 1.7-1.6" /></>,
  route: <><path d="M5 19c0-4 4-4 7-6s5-3 5-7" strokeDasharray="2 3.2" /><circle cx="5" cy="19" r="1.8" /><path d="M17 2.5a3 3 0 0 1 3 3c0 2.3-3 5-3 5s-3-2.7-3-5a3 3 0 0 1 3-3z" /></>,
  trick: <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z" /></>,
  transport: <><path d="M3 15.5v-4l2-5h10l3 5h2.5v4" /><path d="M3 15.5h17.5" /><circle cx="7" cy="16.5" r="2.2" /><circle cx="16.5" cy="16.5" r="2.2" /><path d="M8 6.5v5h9" /></>,
  border: <><path d="M5 21V4M5 4h11l-2 3.5 2 3.5H5" /></>,
  cold: <path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5" />,
  moon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" />,
  tip: <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z" /></>,
  warning: <><path d="M10.3 4 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z" /><path d="M12 9.5v4.5M12 17.2v.1" /></>,
  share: <><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1" /></>,
  link: <><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4l-1 1" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1-1" /></>,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  play: <><rect x="2.5" y="4.5" width="19" height="15" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
  map: <><path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z" /><path d="M9 4v13.5M15 6.5V20" /></>,
  print: <><path d="M7 9V3.5h10V9M7 17.5H4.5v-7a1.5 1.5 0 0 1 1.5-1.5h12a1.5 1.5 0 0 1 1.5 1.5v7H17" /><path d="M7 14h10v6.5H7z" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  back: <path d="M20 12H5m6-6-6 6 6 6" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  bag: <><rect x="4.5" y="7.5" width="15" height="13" rx="3" /><path d="M9 7.5V5.5a3 3 0 0 1 6 0v2M4.5 12.5h15" /></>,
  wallet: <><rect x="3" y="6" width="18" height="13.5" rx="3" /><path d="M3 10h18M16 14.5h1.5M6 6l9-3 1.5 3" /></>,
  shield: <><path d="M12 2.8 4.5 5.8v5.7c0 4.6 3.2 8.2 7.5 9.7 4.3-1.5 7.5-5.1 7.5-9.7V5.8z" /><path d="m8.8 12.2 2.3 2.3 4.3-4.5" /></>,
  car: <><path d="M4 16.5V12l2-5.2A1.5 1.5 0 0 1 7.4 6h9.2a1.5 1.5 0 0 1 1.4.8L20 12v4.5" /><path d="M3 16.5h18M4 12h16" /><circle cx="7.5" cy="17" r="1.8" /><circle cx="16.5" cy="17" r="1.8" /></>,
  train: <><rect x="5" y="3.5" width="14" height="13" rx="3" /><path d="M5 10h14M8.5 20l1.5-3.5M15.5 20 14 16.5" /><circle cx="8.5" cy="13.3" r=".6" /><circle cx="15.5" cy="13.3" r=".6" /></>,
  bus: <><rect x="4" y="3.5" width="16" height="14" rx="2.5" /><path d="M4 9.5h16M7 17.5V20M17 17.5V20" /><circle cx="7.5" cy="14" r=".6" /><circle cx="16.5" cy="14" r=".6" /></>,
  walk: <><circle cx="13" cy="4.5" r="2" /><path d="m9 21 2.5-6.5L14 17v4M7.5 12l2-4 3.5-.5 2.5 3.5 2.5 1M11.5 14.5 13 7.5" /></>,
  replay: <><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4.5h4.5" /></>,
  minus: <path d="M5 12h14" />,
  flight: <path d="M20.5 3.5c-1-1-2.8-.6-4 .6L13.3 7.3 4.8 5 3.2 6.6l6.9 4L6.8 14l-2.9-.4-1.4 1.4 3.9 2.2 2.2 3.9 1.4-1.4-.4-2.9 3.4-3.3 4 6.9 1.6-1.6-2.3-8.5 3.2-3.2c1.2-1.2 1.6-3 1-4z" />,
  boat: <><path d="M3 15.5h18l-2.500 4.500H6z" /><path d="M12 3.500v9M12 4.500l6 8h-6" /></>,
  download: <><path d="M12 3.5v12M6.5 10.5 12 16l5.5-5.5" /><path d="M4.5 20.5h15" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  ticket: <><path d="M3 8a2 2 0 0 0 0 4v4.5A1.5 1.5 0 0 0 4.5 18h15a1.5 1.5 0 0 0 1.5-1.5V12a2 2 0 0 1 0-4V5.5A1.5 1.5 0 0 0 19.5 4h-15A1.5 1.5 0 0 0 3 5.5z" /><path d="M14.5 4v14" strokeDasharray="2 2.5" /></>,
} as const;

const filled = {
  whatsapp: (
    <path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.8L2.4 21.6l4.8-1.2A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.3z" />
  ),
  instagram: (
    <path d="M12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1.1-.1-1.4-.1-4.1s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.1-.1zM12 2c-2.7 0-3.1 0-4.2.1C4.2 2.2 2.2 4.2 2.1 7.8 2 8.9 2 9.3 2 12s0 3.1.1 4.2c.1 3.6 2.1 5.6 5.7 5.7 1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1c3.6-.1 5.6-2.1 5.7-5.7.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.1-3.6-2.1-5.6-5.7-5.7C15.1 2 14.7 2 12 2zm0 4.9a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.5a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.3-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
  ),
  youtube: (
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />
  ),
} as const;

export type IconName = keyof typeof paths | keyof typeof filled;

export function Icon({ name, size = 20, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  const isFilled = name in filled;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {isFilled ? filled[name as keyof typeof filled] : paths[name as keyof typeof paths]}
    </svg>
  );
}

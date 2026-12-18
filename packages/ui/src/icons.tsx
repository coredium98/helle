import React from "react";

export type SfIconName =
  | "sidebar.left"
  | "sidebar.right"
  | "magnifyingglass"
  | "gearshape"
  | "speaker.wave.2"
  | "mic"
  | "stop.fill"
  | "square.grid.2x2"
  | "safari.compass"
  | "point.3.connected.trianglepath"
  | "tram"
  | "checkmark.seal"
  | "waveform"
  | "book.closed"
  | "arrow.triangle.turn.up.right.diamond"
  | "square.stack.3d.up"
  | "bubble.left.and.bubble.right"
  | "bolt.circle"
  | "arrow.left.arrow.right.circle"
  | "eye.circle"
  | "clock.circle"
  | "chevron.right"
  | "chevron.down"
  | "xmark"
  | "plus.magnifyingglass"
  | "minus.magnifyingglass"
  | "arrow.left.arrow.right"
  | "arrow.right"
  | "arrow.counterclockwise"
  | "play.fill"
  | "sparkles"
  | "key"
  | "tray.and.arrow.down";

const CATEGORY_ICON_FALLBACK_MAP: Readonly<Record<string, SfIconName>> = {
  "arrow.triangle.turn.up.right.diamond": "arrow.triangle.turn.up.right.diamond",
  "square.stack.3d.up": "square.stack.3d.up",
  "bubble.left.and.bubble.right": "bubble.left.and.bubble.right",
  "bolt.circle": "bolt.circle",
  "arrow.left.arrow.right.circle": "arrow.left.arrow.right.circle",
  "eye.circle": "eye.circle",
  "clock.circle": "clock.circle",
};

export function resolveCategoryIconName(rawName: string): SfIconName {
  return CATEGORY_ICON_FALLBACK_MAP[rawName] ?? "square.grid.2x2";
}

export function SfIcon({
  name,
  size = 16,
}: {
  name: SfIconName;
  size?: number;
}): React.ReactElement {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "sidebar.left":
      return (
        <svg {...common}>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.4" />
          <line x1="7.4" y1="3.5" x2="7.4" y2="16.5" />
          <line x1="4.6" y1="6.8" x2="5.8" y2="6.8" />
          <line x1="4.6" y1="9.5" x2="5.8" y2="9.5" />
        </svg>
      );
    case "sidebar.right":
      return (
        <svg {...common}>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.4" />
          <line x1="12.6" y1="3.5" x2="12.6" y2="16.5" />
          <line x1="14.2" y1="6.8" x2="15.4" y2="6.8" />
          <line x1="14.2" y1="9.5" x2="15.4" y2="9.5" />
        </svg>
      );
    case "magnifyingglass":
      return (
        <svg {...common}>
          <circle cx="8.8" cy="8.8" r="5.1" />
          <line x1="12.7" y1="12.7" x2="17" y2="17" />
        </svg>
      );
    case "gearshape":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="2.5" />
          <path d="M8.8 2.6h2.4l.4 1.7a5.7 5.7 0 0 1 1.4.6l1.5-.9 1.7 1.7-.9 1.5c.3.4.5.9.6 1.4l1.7.4v2.4l-1.7.4a5.7 5.7 0 0 1-.6 1.4l.9 1.5-1.7 1.7-1.5-.9a5.7 5.7 0 0 1-1.4.6l-.4 1.7H8.8l-.4-1.7a5.7 5.7 0 0 1-1.4-.6l-1.5.9-1.7-1.7.9-1.5a5.7 5.7 0 0 1-.6-1.4l-1.7-.4V9l1.7-.4c.1-.5.3-1 .6-1.4l-.9-1.5 1.7-1.7 1.5.9c.4-.3.9-.5 1.4-.6l.4-1.7z" />
        </svg>
      );
    case "speaker.wave.2":
      return (
        <svg {...common}>
          <path d="M3.4 8h2.8l3.9-3.3v10.6L6.2 12H3.4z" />
          <path d="M13.2 7.4a3.7 3.7 0 0 1 0 5.2M15.6 5.4a6.6 6.6 0 0 1 0 9.2" />
        </svg>
      );
    case "mic":
      return (
        <svg {...common}>
          <rect x="7.4" y="2.8" width="5.2" height="8.4" rx="2.6" />
          <path d="M5 9.4a5 5 0 0 0 10 0M10 14.4v2.8M7.5 17.2h5" />
        </svg>
      );
    case "stop.fill":
      return (
        <svg {...common}>
          <rect x="5" y="5" width="10" height="10" rx="2" fill="currentColor" />
        </svg>
      );
    case "square.grid.2x2":
      return (
        <svg {...common}>
          <rect x="3.2" y="3.2" width="5.6" height="5.6" rx="1.4" />
          <rect x="11.2" y="3.2" width="5.6" height="5.6" rx="1.4" />
          <rect x="3.2" y="11.2" width="5.6" height="5.6" rx="1.4" />
          <rect x="11.2" y="11.2" width="5.6" height="5.6" rx="1.4" />
        </svg>
      );
    case "safari.compass":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <polygon points="8.3,8.3 13.7,6.3 11.7,11.7 6.3,13.7" />
        </svg>
      );
    case "point.3.connected.trianglepath":
      return (
        <svg {...common}>
          <circle cx="5.2" cy="10" r="2.1" />
          <circle cx="14.8" cy="5.4" r="2.1" />
          <circle cx="14.8" cy="14.6" r="2.1" />
          <path d="M7.2 9.1l5.6-2.7M7.2 10.9l5.6 2.7" />
        </svg>
      );
    case "tram":
      return (
        <svg {...common}>
          <rect x="4.5" y="4" width="11" height="11.4" rx="2.4" />
          <line x1="4.5" y1="9.8" x2="15.5" y2="9.8" />
          <circle cx="7.5" cy="12.8" r="0.85" fill="currentColor" />
          <circle cx="12.5" cy="12.8" r="0.85" fill="currentColor" />
          <line x1="7.2" y1="2.3" x2="12.8" y2="2.3" />
          <line x1="6.2" y1="15.6" x2="4.8" y2="17.5" />
          <line x1="13.8" y1="15.6" x2="15.2" y2="17.5" />
        </svg>
      );
    case "checkmark.seal":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.1" />
          <path d="M6.8 10.2l2.1 2.2 4.4-4.6" />
        </svg>
      );
    case "waveform":
      return (
        <svg {...common}>
          <path d="M3.2 9.5v1M6.2 6.5v7M9.2 3.8v12.4M12.2 6.8v6.4M15.2 5.2v9.6M17.6 8.8v2.4" />
        </svg>
      );
    case "book.closed":
      return (
        <svg {...common}>
          <path d="M5.2 3.4h10.3v13.2H5.2A1.7 1.7 0 0 1 3.5 15V5.1a1.7 1.7 0 0 1 1.7-1.7z" />
          <line x1="7" y1="3.4" x2="7" y2="16.6" />
        </svg>
      );
    case "arrow.triangle.turn.up.right.diamond":
      return (
        <svg {...common}>
          <path d="M10 2.4l7.6 7.6-7.6 7.6L2.4 10z" />
          <path d="M7.5 12v-2.2a1.4 1.4 0 0 1 1.4-1.4h3.6" />
          <path d="M11 6.9l1.8 1.5-1.8 1.5" />
        </svg>
      );
    case "square.stack.3d.up":
      return (
        <svg {...common}>
          <path d="M10 3.2l6.4 3.2L10 9.6 3.6 6.4z" />
          <path d="M3.6 10l6.4 3.2 6.4-3.2" />
          <path d="M3.6 13.4l6.4 3.2 6.4-3.2" />
        </svg>
      );
    case "bubble.left.and.bubble.right":
      return (
        <svg {...common}>
          <path d="M3.2 5.6A2.2 2.2 0 0 1 5.4 3.4h5.4A2.2 2.2 0 0 1 13 5.6v3.2a2.2 2.2 0 0 1-2.2 2.2H7.2l-2.8 2v-2H5.4a2.2 2.2 0 0 1-2.2-2.2z" />
          <path d="M13 8.2h1.8a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-.8v1.6l-2.2-1.6H9.6a2 2 0 0 1-1.8-1.2" />
        </svg>
      );
    case "bolt.circle":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <path d="M10.8 5.6L7.4 10.3h2.7l-.9 4.1 3.4-4.7H9.9z" />
        </svg>
      );
    case "arrow.left.arrow.right.circle":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <path d="M6.8 8.2h6.4M11.4 6.5l1.8 1.7-1.8 1.7M13.2 11.8H6.8M8.6 10.1l-1.8 1.7 1.8 1.7" />
        </svg>
      );
    case "eye.circle":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <path d="M5.6 10c1.1-2.1 2.7-3.1 4.4-3.1s3.3 1 4.4 3.1c-1.1 2.1-2.7 3.1-4.4 3.1S6.7 12.1 5.6 10z" />
          <circle cx="10" cy="10" r="1.3" fill="currentColor" />
        </svg>
      );
    case "clock.circle":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.2" />
          <path d="M10 6.2V10l2.6 1.6" />
        </svg>
      );
    case "chevron.right":
      return (
        <svg {...common}>
          <path d="M7.5 5.2L12.5 10l-5 4.8" />
        </svg>
      );
    case "chevron.down":
      return (
        <svg {...common}>
          <path d="M5.2 7.5L10 12.5l4.8-5" />
        </svg>
      );
    case "xmark":
      return (
        <svg {...common}>
          <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
        </svg>
      );
    case "plus.magnifyingglass":
      return (
        <svg {...common}>
          <circle cx="8.8" cy="8.8" r="5.1" />
          <path d="M8.8 6.6v4.4M6.6 8.8h4.4M12.7 12.7L17 17" />
        </svg>
      );
    case "minus.magnifyingglass":
      return (
        <svg {...common}>
          <circle cx="8.8" cy="8.8" r="5.1" />
          <path d="M6.6 8.8h4.4M12.7 12.7L17 17" />
        </svg>
      );
    case "arrow.left.arrow.right":
      return (
        <svg {...common}>
          <path d="M4.2 7.4h11.6M13.2 4.8l2.6 2.6-2.6 2.6M15.8 12.6H4.2M6.8 10l-2.6 2.6 2.6 2.6" />
        </svg>
      );
    case "key":
      return (
        <svg {...common}>
          <circle cx="7.2" cy="10" r="3.4" />
          <path d="M10.6 10h6.2M14.4 10v2.4M16.6 10v2.4" />
        </svg>
      );
    case "tray.and.arrow.down":
      return (
        <svg {...common}>
          <path d="M10 3.4v8.2M7.2 8.8L10 11.6l2.8-2.8" />
          <path d="M3.4 12.4h3.4l1.1 1.8h4.2l1.1-1.8h3.4v3.2a1.4 1.4 0 0 1-1.4 1.4H4.8a1.4 1.4 0 0 1-1.4-1.4z" />
        </svg>
      );
    case "play.fill":
      return (
        <svg {...common}>
          <polygon points="6.2,4.4 15.6,10 6.2,15.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...common}>
          <path d="M10 3.2l1.4 3.8 3.8 1.4-3.8 1.4L10 13.6l-1.4-3.8-3.8-1.4 3.8-1.4z" />
          <path d="M15.4 12.8l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
        </svg>
      );
    case "arrow.right":
      return (
        <svg {...common}>
          <path d="M4.2 10h11.6M11.6 5.8L15.8 10l-4.2 4.2" />
        </svg>
      );
    case "arrow.counterclockwise":
      return (
        <svg {...common}>
          <path d="M4.8 6.4V3.2M4.8 6.4H8" />
          <path d="M5.1 6.3a6.2 6.2 0 1 1-.6 4.7" />
        </svg>
      );
    default: {
      const _exhaustive: never = name;
      return <svg {...common}>{_exhaustive}</svg>;
    }
  }
}

import React from "react";

export type SfIconName =
  | "sidebar.left"
  | "sidebar.right"
  | "magnifyingglass"
  | "gearshape"
  | "speaker.wave.2"
  | "mic"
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
  | "clock.circle";

export function SfIcon({
  name,
  size = 16,
}: {
  name: SfIconName | string;
  size?: number;
}): React.ReactElement {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "sidebar.left":
      return (
        <svg {...common}>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" />
          <line x1="7.5" y1="3.5" x2="7.5" y2="16.5" />
        </svg>
      );
    case "sidebar.right":
      return (
        <svg {...common}>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" />
          <line x1="12.5" y1="3.5" x2="12.5" y2="16.5" />
        </svg>
      );
    case "magnifyingglass":
      return (
        <svg {...common}>
          <circle cx="9" cy="9" r="5.2" />
          <line x1="13" y1="13" x2="17" y2="17" />
        </svg>
      );
    case "gearshape":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="3" />
          <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" />
        </svg>
      );
    case "speaker.wave.2":
      return (
        <svg {...common}>
          <path d="M3.5 8h3l4-3.5v11L6.5 12h-3z" />
          <path d="M13.5 7.2a4 4 0 0 1 0 5.6M15.8 5.2a7 7 0 0 1 0 9.6" />
        </svg>
      );
    case "mic":
      return (
        <svg {...common}>
          <rect x="7.5" y="3" width="5" height="8.5" rx="2.5" />
          <path d="M5 9.5a5 5 0 0 0 10 0M10 14.5v3M7.5 17.5h5" />
        </svg>
      );
    case "tram":
      return (
        <svg {...common}>
          <rect x="4.5" y="4" width="11" height="11.5" rx="2.5" />
          <line x1="4.5" y1="10" x2="15.5" y2="10" />
          <circle cx="7.5" cy="13" r="0.9" fill="currentColor" />
          <circle cx="12.5" cy="13" r="0.9" fill="currentColor" />
          <line x1="7" y1="2.2" x2="13" y2="2.2" />
        </svg>
      );
    case "checkmark.seal":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7" />
          <path d="M6.8 10.2l2.2 2.2 4.4-4.6" />
        </svg>
      );
    case "waveform":
      return (
        <svg {...common}>
          <path d="M3 10v0M6 6.5v7M9 4v12M12 7v6M15 5.5v9M17.5 9v2" />
        </svg>
      );
    case "book.closed":
      return (
        <svg {...common}>
          <path d="M5 3.5h10.5v13H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5z" />
          <line x1="7" y1="3.5" x2="7" y2="16.5" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="6" cy="10" r="2.2" />
          <circle cx="14.5" cy="6" r="2.2" />
          <circle cx="14.5" cy="14" r="2.2" />
          <path d="M8 9l4.4-2.2M8 11l4.4 2.2" />
        </svg>
      );
  }
}

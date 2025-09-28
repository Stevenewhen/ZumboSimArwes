// components/icons/GundamIcons.jsx
import React from "react";

/** Base: keeps props consistent, inherits currentColor */
function Svg({ size = 18, strokeWidth = 1.6, className, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/* 1) Shield — hex plate + inner beam crest */
export function ShieldIcon(props) {
  return (
    <Svg {...props}>
      {/* Hex panel */}
      <path d="M12 2.5 19 6v6l-7 3.5L5 12V6l7-3.5Z" />
      {/* Inner V/crest */}
      <path d="M8.8 9.25 12 11l3.2-1.75" />
      <path d="M12 11v3.3" />
    </Svg>
  );
}

/* 2) Hand (cards) — fanned tactical cards for “hand” */
export function HandCardsIcon(props) {
  return (
    <Svg {...props}>
      {/* back card */}
      <path d="M6.5 7.5 11 6l3 5-4.5 1.5-3-5Z" />
      {/* mid card */}
      <path d="M9 6l4.2-1.2 3 5L12 11z" />
      {/* front card w/ visor slit */}
      <path d="M11.5 5l4.2-1.2 3 5-4.2 1.2z" />
      <path d="M14.8 6.8h2.1" />
    </Svg>
  );
}

/* 3) Deck — stacked cartridge mags (looks like a deck/stack) */
export function DeckStackIcon(props) {
  return (
    <Svg {...props}>
      <rect x="6" y="5" width="10" height="6" rx="1.2" />
      <path d="M8 7h6" />
      <rect x="5" y="10" width="12" height="6" rx="1.2" />
      <path d="M7 12h8" />
      <path d="M4 15h14" />
    </Svg>
  );
}

/* 4) Trash — angular mech-bin */
export function TrashCanIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5 7h14" />
      <path d="M9.5 5h5l.8 1.5H8.7L9.5 5Z" />
      <rect x="6.5" y="7" width="11" height="11" rx="1.4" />
      <path d="M10 10.2v6" />
      <path d="M14 10.2v6" />
    </Svg>
  );
}

/* 5) Energy Pip — small hex pip you can recolor (optional) */
export function HexPipIcon(props) {
  return (
    <Svg size={12} strokeWidth={1.8} {...props}>
      <path d="M6 1.8 10.2 4v4L6 10.2 1.8 8V4L6 1.8Z" />
    </Svg>
  );
}

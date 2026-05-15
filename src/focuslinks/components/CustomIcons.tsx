/**
 * FocusLinks Custom SVG Icon Components
 *
 * Optometry-themed icon set with subtle eye/vision motifs.
 * All icons use viewBox="0 0 24 24", stroke-based rendering,
 * and inherit color via `stroke="currentColor"` for Tailwind compatibility.
 * Designed to look great at 20px (w-5 h-5) and 24px (w-6 h-6) sizes.
 */

import React from 'react';

interface IconProps {
  className?: string;
}

const svgBase = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

// ─── DirectoryIcon ──────────────────────────────────────────────────
// Person silhouette with a magnifying glass containing an eye.
// Finding people + optometry vision motif.
export const DirectoryIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Person head */}
    <circle cx="9" cy="7" r="3.5" />
    {/* Person body */}
    <path d="M3 21v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 3.5 1.5" />
    {/* Magnifying glass handle */}
    <path d="M17.5 13.5l3 3" />
    {/* Magnifying glass ring with eye shape */}
    <circle cx="15" cy="11" r="4" />
    {/* Eye/iris detail inside magnifying glass */}
    <path d="M12 11c1-1.5 2-2 3-2s2 .5 3 2c-1 1.5-2 2-3 2s-2-.5-3-2z" />
    <circle cx="15" cy="11" r="1" />
  </svg>
);

// ─── FeedIcon ────────────────────────────────────────────────────────
// Flowing speech-bubble streams with an iris pattern at the center.
// Dynamic feed + subtle eye motif in the flow.
export const FeedIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Top speech bubble */}
    <path d="M21 8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" />
    {/* Bottom speech bubble (reversed) */}
    <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" />
    {/* Central iris ring — the eye in the feed */}
    <circle cx="12" cy="12" r="3.5" />
    {/* Iris inner ring */}
    <circle cx="12" cy="12" r="1.5" />
    {/* Flow lines — streaming in and out */}
    <path d="M8 12H3" />
    <path d="M21 12h-5" />
  </svg>
);

// ─── BlogIcon ────────────────────────────────────────────────────────
// A quill pen with an iris detail at the nib — writing + vision.
// Clean single-object design with eye at the creative point.
export const BlogIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Quill/pen body */}
    <path d="M17 3l4 4L9 19l-5 1 1-5L17 3z" />
    {/* Pen nib line */}
    <path d="M14 6l4 4" />
    {/* Eye/iris at the pen tip — where vision meets creation */}
    <circle cx="6.5" cy="17.5" r="3" />
    <circle cx="6.5" cy="17.5" r="1.2" />
  </svg>
);

// ─── LabsIcon ────────────────────────────────────────────────────────
// A lab flask fused with a contact lens / iris at the base.
// Scientific + optometry fusion in one icon.
export const LabsIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Flask neck top */}
    <path d="M10 3h4" />
    <path d="M10.5 3v4.5" />
    <path d="M13.5 3v4.5" />
    {/* Flask body — wider base */}
    <path d="M7.5 20a2.5 2.5 0 0 0 2.5 2h4a2.5 2.5 0 0 0 2.5-2l-2.5-7.5a2 2 0 0 0-2-1.5 2 2 0 0 0-2 1.5L7.5 20z" />
    {/* Iris ring inside flask — contact lens + eye motif */}
    <circle cx="12" cy="16" r="2.5" />
    {/* Iris inner detail */}
    <circle cx="12" cy="16" r="1" />
    {/* Small bubbles */}
    <path d="M14 12.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="currentColor" stroke="none" />
  </svg>
);

// ─── ProfilesIcon ────────────────────────────────────────────────────
// An ID badge/card with an eye watermark — professional identity + vision.
// Clean card outline with person silhouette and eye detail.
export const ProfilesIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Card outline */}
    <rect x="3" y="6" width="18" height="14" rx="2" />
    {/* Card clip/notch */}
    <path d="M9 3h6v3H9z" />
    {/* Person silhouette on left of card */}
    <circle cx="9.5" cy="12.5" r="2" />
    <path d="M5 18v-.5a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.5" />
    {/* Eye watermark on right side of card */}
    <path d="M15 14c.8-1.2 1.8-1.5 2.5-1.5s1.7.3 2.5 1.5c-.8 1.2-1.8 1.5-2.5 1.5s-1.7-.3-2.5-1.5z" />
    <circle cx="17.5" cy="14" r="0.8" />
  </svg>
);

// ─── EventsIcon ──────────────────────────────────────────────────────
// A calendar page with an iris ring as the featured date.
// Events + vision motif — the eye marks the date.
export const EventsIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Calendar outline */}
    <rect x="3" y="4" width="18" height="18" rx="2" />
    {/* Calendar header line */}
    <path d="M3 10h18" />
    {/* Calendar hangers */}
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    {/* Iris ring as the featured date */}
    <circle cx="12" cy="16" r="3.5" />
    {/* Pupil */}
    <circle cx="12" cy="16" r="1.5" />
    {/* Small date dots */}
    <circle cx="7" cy="13.5" r="0.4" fill="currentColor" stroke="none" />
    <circle cx="17" cy="13.5" r="0.4" fill="currentColor" stroke="none" />
  </svg>
);

// ─── AcademyIcon ─────────────────────────────────────────────────────
// A graduation cap with an eye on the tassel charm.
// Learning + vision — the eye represents gaining vision/knowledge.
export const AcademyIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Mortarboard top surface */}
    <path d="M2 10l10-5 10 5-10 5z" />
    {/* Cap sides — slight 3D depth */}
    <path d="M6 12v4c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-4" />
    {/* Tassel string */}
    <path d="M20 10v6" />
    {/* Eye/iris as tassel charm — vision of knowledge */}
    <circle cx="20" cy="17.5" r="2" />
    <circle cx="20" cy="17.5" r="0.8" />
  </svg>
);

// ─── CommunityIcon ───────────────────────────────────────────────────
// Connected people forming a circle around a central eye/iris.
// Community + shared vision motif.
export const CommunityIcon: React.FC<IconProps> = ({ className }) => (
  <svg {...svgBase} className={className}>
    {/* Central eye shape — shared vision */}
    <path d="M4 12c2.5-3.5 5-5 8-5s5.5 1.5 8 5c-2.5 3.5-5 5-8 5s-5.5-1.5-8-5z" />
    {/* Iris ring */}
    <circle cx="12" cy="12" r="3" />
    {/* Pupil */}
    <circle cx="12" cy="12" r="1.2" />
    {/* Top person */}
    <circle cx="12" cy="2.5" r="1.5" />
    <path d="M12 4v2.5" />
    {/* Bottom-left person */}
    <circle cx="3" cy="20" r="1.5" />
    <path d="M4.2 19l2-1" />
    {/* Bottom-right person */}
    <circle cx="21" cy="20" r="1.5" />
    <path d="M19.8 19l-2-1" />
  </svg>
);

export type BackdropVariant = "about" | "experience" | "skills" | "portfolio" | "certification";

// Static texture, one per section (grid, ruled lines, dots, column guides, hatch). No motion, no glow.
export default function SectionBackdrop({ variant }: { variant: BackdropVariant }) {
  return <div aria-hidden className={`bd bd-${variant} pointer-events-none absolute inset-0 -z-10`} />;
}

// Brand mark from /logo: a circle split on the diagonal. Same geometry as app/icon.svg.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="2 2 44 44" aria-hidden className={className}>
      <path d="M38.14 9.86A20 20 0 0 0 9.86 38.14Z" transform="translate(-1.6 -1.6)" fill="#1f6feb" />
      <path d="M9.86 38.14A20 20 0 0 0 38.14 9.86Z" transform="translate(1.6 1.6)" fill="#8bb9ff" />
    </svg>
  );
}

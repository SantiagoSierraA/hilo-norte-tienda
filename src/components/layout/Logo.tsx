import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-tinta" aria-label="Hilo Norte, ir al inicio">
      <svg viewBox="0 0 32 32" aria-hidden className="size-8">
        <circle cx="16" cy="16" r="15" className="fill-cobre" />
        <path
          d="M6 20c3-4 5-4 7-1s4 3 6-1 4-5 7-2"
          className="fill-none stroke-arena"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M21 6l-7 13" className="stroke-arena" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="21.3" cy="7.2" r="1.2" className="fill-none stroke-arena" strokeWidth="1" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">Hilo Norte</span>
    </Link>
  );
}

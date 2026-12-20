import Link from "next/link";

/** Brand mark (asset, not an icon): a gold lotus. */
export function LotusMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="vp-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3D58A" />
          <stop offset="1" stopColor="#C08F2E" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#vp-gold)" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M24 8c5 6 5 15 0 22-5-7-5-16 0-22Z" />
        <path d="M22 30c-8-1-13-8-13-15 6 1 11 6 13 15Z" />
        <path d="M26 30c8-1 13-8 13-15-6 1-11 6-13 15Z" />
        <path d="M20 31c-9 1-15-4-17-9 7-1 13 3 17 9Z" />
        <path d="M28 31c9 1 15-4 17-9-7-1-13 3-17 9Z" />
        <path d="M10 36c9 3 19 3 28 0" />
      </g>
      <circle cx="24" cy="40" r="1.6" fill="#E3BF6A" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex min-w-0 shrink items-center gap-2 rounded-lg sm:gap-2.5" aria-label="VivahPatra home">
      <LotusMark size={40} />
      <span className="leading-tight">
        <span className="block font-display text-[19px] font-semibold tracking-wide text-[#fbefd6] max-[360px]:sr-only sm:text-[22px]">VivahPatra</span>
        <span className="hidden font-display text-[13px] text-[#e3bf6a] sm:block">Marriage Biodata Studio</span>
      </span>
    </Link>
  );
}

import Link from "next/link";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * ABS Logistic brand lockup — recreated as inline SVG from the official logo.
 *   • "ABS" wordmark (navy A/B, orange S) with a speed swoosh
 *   • Stylised truck cab silhouette
 *   • "LOGISTIC PVT. LTD." + slogan beneath
 * No network request, scales crisply, and `tone` adapts it to light vs. dark
 * surfaces. The truck + sublines hide on very small widths to stay legible.
 */
export function Logo({
  className,
  tone = "navy",
  showTagline = false,
}: {
  className?: string;
  tone?: "navy" | "white";
  /** Show the slogan line under the lockup (used in the footer). */
  showTagline?: boolean;
}) {
  const wordmark = tone === "white" ? "#FFFFFF" : "#081B2F";
  const sub = tone === "white" ? "rgba(255,255,255,0.7)" : "#64748B";
  const slogan = tone === "white" ? "rgba(255,255,255,0.55)" : "#94A3B8";

  return (
    <Link
      href="/"
      aria-label={`${SITE.legalName} home`}
      className={cn("group inline-flex items-center", className)}
    >
      <svg
        viewBox="0 0 320 96"
        className="h-11 w-auto sm:h-12"
        role="img"
        aria-hidden="true"
        fill="none"
      >
        {/* Speed swoosh under the wordmark */}
        <path
          d="M10 70 C70 52, 150 52, 214 40"
          stroke="#FF6A00"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M214 40 l14 -3 -10 9 z" fill="#FF6A00" />

        {/* A */}
        <path
          d="M18 60 L40 14 L52 14 L74 60 L60 60 L54.5 47 L37 47 L31.5 60 Z M41 37 L50.5 37 L45.8 25 Z"
          fill={wordmark}
        />
        {/* B */}
        <path
          d="M80 14 L104 14 C114 14 120 19 120 27 C120 32 117 35 113 37 C118 39 121 43 121 49 C121 56 115 60 104 60 L80 60 Z M92 24 L92 33 L102 33 C106 33 108 31 108 28.5 C108 26 106 24 102 24 Z M92 41 L92 50 L103 50 C107 50 109 48 109 45.5 C109 43 107 41 103 41 Z"
          fill={wordmark}
        />
        {/* S — brand orange with motion swooshes */}
        <path
          d="M152 27 C152 19 145 13 133 13 C122 13 128.5 13 128.5 13 C118 13 128 21 138 24 C150 27.6 156 31 156 40 C156 50 148 61 134 61 C120 61 126 61 126 61 C137 61 132 51 122 48 C110 44.5 152 35 152 27 Z"
          fill="#FF6A00"
        />
        <path
          d="M126 22 C133 17 144 16 152 19 L150 26 C143 23 134 24 128 28 Z"
          fill="#FF6A00"
        />
        <path
          d="M140 50 C133 55 122 56 114 53 L116 46 C123 49 132 48 138 44 Z"
          fill="#FF6A00"
        />
        {/* Motion lines trailing the S */}
        <path d="M162 20 h26" stroke="#FF6A00" strokeWidth="4" strokeLinecap="round" />
        <path d="M168 30 h20" stroke="#FF6A00" strokeWidth="4" strokeLinecap="round" />

        {/* Truck cab silhouette */}
        <g fill={wordmark}>
          <path d="M214 30 L246 30 C250 30 253 32 255 36 L264 36 C268 36 271 39 271 43 L271 60 L214 60 Z" />
          <rect x="222" y="35" width="16" height="11" rx="1.5" fill={tone === "white" ? "#081B2F" : "#FFFFFF"} opacity="0.92" />
          <rect x="244" y="38" width="9" height="8" rx="1.5" fill={tone === "white" ? "#081B2F" : "#FFFFFF"} opacity="0.92" />
        </g>
        <circle cx="228" cy="62" r="6.5" fill={wordmark} />
        <circle cx="228" cy="62" r="2.5" fill={tone === "white" ? "#081B2F" : "#FFFFFF"} />
        <circle cx="258" cy="62" r="6.5" fill={wordmark} />
        <circle cx="258" cy="62" r="2.5" fill={tone === "white" ? "#081B2F" : "#FFFFFF"} />

        {/* LOGISTIC PVT. LTD. */}
        <text
          x="18"
          y="82"
          fill={sub}
          fontFamily="var(--font-inter), Arial, sans-serif"
          fontSize="13"
          fontWeight="700"
          letterSpacing="3.2"
        >
          LOGISTIC PVT. LTD.
        </text>
      </svg>

      {showTagline && (
        <span
          className="ml-3 hidden border-l pl-3 text-[11px] font-medium uppercase tracking-[0.18em] lg:inline"
          style={{ color: slogan, borderColor: "currentColor" }}
        >
          Moving possibilities, delivering trust
        </span>
      )}
    </Link>
  );
}

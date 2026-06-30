import { PARTNERS } from "@/lib/content";

/** Trust strip — infinite, reduced-motion-safe marquee of client names. */
export function LogoMarquee() {
  const row = [...PARTNERS, ...PARTNERS];
  return (
    <section className="border-b border-line bg-white py-12" aria-label="Trusted by leading brands">
      <div className="section-shell">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          Supporting logistics operations for leading e-commerce brands
        </p>
      </div>
      <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-16 pr-16 motion-reduce:animate-none">
          {row.map((name, i) => (
            <li
              key={`${name}-${i}`}
              className="whitespace-nowrap text-xl font-bold tracking-tight text-navy/30 transition-colors hover:text-navy/70"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

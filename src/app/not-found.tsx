import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SERVICE_LINKS } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-hidden bg-soft-gradient px-6 pt-24">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-orange/10 blur-[140px]"
        aria-hidden="true"
      />
      <div className="relative max-w-xl text-center">
        <p className="text-7xl font-extrabold tracking-tighter text-gradient-orange sm:text-8xl">
          404
        </p>
        <h1 className="mt-6 text-3xl font-bold text-navy sm:text-4xl">
          This route went off-course
        </h1>
        <p className="mt-4 text-pretty leading-relaxed text-muted">
          The page you&apos;re looking for has moved or never existed. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Button>
          <Button href="/contact" size="lg" variant="secondary">
            <Search className="h-4 w-4" aria-hidden="true" />
            Contact us
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {SERVICE_LINKS.map((s) => (
            <Link key={s.href} href={s.href} className="font-medium text-muted hover:text-orange">
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

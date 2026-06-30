import { Container, Section } from "@/components/ui/Container";
import { StatCounter } from "@/components/ui/StatCounter";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { STATS } from "@/lib/content";

export function StatsBand() {
  return (
    <Section className="relative overflow-hidden bg-navy-gradient">
      <div className="pointer-events-none absolute inset-0 grid-pattern-light opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange/20 blur-[140px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <RevealGroup className="grid grid-cols-2 gap-y-14 lg:grid-cols-4">
          {STATS.map((stat) => (
            <RevealItem key={stat.label} className="text-center lg:text-left">
              <p className="text-5xl font-extrabold tracking-tighter text-white sm:text-6xl">
                <StatCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="text-gradient-orange"
                />
              </p>
              <p className="mt-3 text-sm font-medium uppercase tracking-wider text-white/55">
                {stat.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

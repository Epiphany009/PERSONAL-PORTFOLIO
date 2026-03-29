import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const fitSignals = [
  "You have operational complexity and need AI to improve execution, not just experiments.",
  "Your product or ops team is moving fast but lacks a clear systems model.",
  "You want automation that is reliable, observable, and adopted by real teams.",
];

const outcomes = [
  "Clearer decision flow across teams",
  "Lower manual process load and error rates",
  "Stronger product-operational alignment",
  "System design that scales with growth",
];

export function FitSection() {
  return (
    <section id="fit" className="border-t border-line py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Strategic Fit"
            title="Built for teams that want operating leverage, not surface-level AI."
            description="I partner best with founders and leaders who care about durable systems, measurable outcomes, and high-clarity execution."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="rounded-2xl border border-line bg-surface p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-glow sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-text">You are a strong fit if...</h3>
              <ul className="mt-5 space-y-4">
                {fitSignals.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-line bg-background px-4 py-3 text-sm leading-relaxed text-muted transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/45"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="rounded-2xl border border-line bg-surface p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-glow sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-text">What you can expect</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="rounded-xl border border-line bg-background px-4 py-4 text-sm font-medium text-text transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/45"
                  >
                    {outcome}
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

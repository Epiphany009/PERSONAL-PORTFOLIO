import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { insights } from "@/lib/site-content";

export function InsightsSection() {
  return (
    <section id="insights" className="border-t border-line py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Thinking"
            title="Operational intelligence, product strategy, and systems design."
            description="Ideas I use to help teams structure better decisions and build high-leverage technology."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {insights.map((insight, index) => (
            <Reveal key={insight.slug} delay={0.05 * index}>
              <Link
                href={insight.href}
                className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
                aria-label={`Read insight: ${insight.title}`}
              >
                <article className="h-full rounded-2xl border border-line bg-surface p-6 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/55 hover:shadow-glow">
                  <h3 className="font-heading text-xl font-semibold text-text">{insight.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{insight.summary}</p>
                  <span className="mt-4 inline-flex text-sm font-medium text-text transition-colors duration-300 group-hover:text-accent">
                    Explore perspective {"->"}
                  </span>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

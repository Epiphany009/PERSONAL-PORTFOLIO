import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/site-content";

export function ProcessSection() {
  return (
    <section id="process" className="border-t border-line py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Engagement Model"
            title="A structured process that turns complexity into execution."
            description="Each engagement follows a disciplined operating sequence so outcomes are clear, measurable, and repeatable."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.04}>
              <article className="group rounded-2xl border border-line bg-surface p-6 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-accent/60 hover:shadow-glow">
                <div className="brand-gradient inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-xs font-semibold text-white transition-transform duration-300 group-hover:scale-110">
                  0{index + 1}
                </div>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-text">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

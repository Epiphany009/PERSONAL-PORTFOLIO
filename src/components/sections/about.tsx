import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent, skillGroups } from "@/lib/site-content";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="About"
            title="Engineering-led thinking for intelligent product and system design."
            description="I help organizations translate complex operational problems into practical systems that teams can trust and scale."
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          <Reveal>
            <article className="rounded-[2rem] border border-line bg-surface p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow sm:p-9">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                <div>
                  <p className="text-base leading-relaxed text-muted sm:text-lg">{aboutContent.intro}</p>
                  <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{aboutContent.detail}</p>
                </div>

                <div className="rounded-2xl border border-line bg-background/55 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    Working Style
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    I approach product and operations work like systems engineering: clarify the
                    constraints, map the flow, identify leverage points, and design for reliability
                    at scale.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {skillGroups.map((group, index) => (
                <article
                  key={group.title}
                  className="group rounded-2xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/45 hover:shadow-glow"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <h3 className="font-heading text-base font-semibold text-text">{group.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-text"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

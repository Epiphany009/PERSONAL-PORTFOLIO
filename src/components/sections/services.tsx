import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/lib/site-content";

export function ServicesSection() {
  return (
    <section id="services" className="border-t border-line py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Services"
            title="Strategic and technical services built for execution."
            description="From AI implementation to process architecture, each engagement is designed to improve performance and create durable operational leverage."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={0.05 * index}>
              <Link
                href={service.href}
                className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
                aria-label={`View ${service.title} service details`}
              >
                <article className="h-full rounded-2xl border border-line bg-surface p-7 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-accent/55 hover:shadow-glow">
                  <div className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-105">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-semibold text-text">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex text-sm font-medium text-text transition-colors duration-300 group-hover:text-accent">
                    Scope engagement {"->"}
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

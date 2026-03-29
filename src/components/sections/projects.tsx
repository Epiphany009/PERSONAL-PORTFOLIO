import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/site-content";

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-line py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Selected Projects"
            title="Applied systems work with measurable operational outcomes."
            description="A sample of engagements where engineering rigor and product strategy unlocked faster execution and better decision quality."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={0.04 * index}>
              <article className="group h-full overflow-hidden rounded-2xl border border-line bg-surface p-3 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-accent/65 hover:shadow-glow">
                <div className="relative overflow-hidden rounded-xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={800}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                <div className="px-4 pb-4 pt-5">
                  <h3 className="font-heading text-2xl font-semibold text-text">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-background px-3 py-1 text-xs uppercase tracking-[0.08em] text-muted transition-colors duration-300 group-hover:text-text"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 text-sm font-medium text-accent">{project.outcome}</p>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text transition-colors duration-300 hover:text-accent"
                  >
                    View Case Study
                    <span aria-hidden="true">{"->"}</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

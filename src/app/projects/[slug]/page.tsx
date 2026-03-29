import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { caseStudies } from "@/lib/site-content";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: study.title,
    description: study.description,
    openGraph: {
      title: study.title,
      description: study.description,
      images: [study.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-20 pt-10 sm:pb-24 sm:pt-14">
      <Container>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-text"
        >
          <span aria-hidden="true">{"<-"}</span>
          Back to projects
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <article className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Case Study</p>
            <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight text-text sm:text-5xl">
              {study.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{study.description}</p>

            <div className="mt-8 flex flex-wrap gap-2">
              {study.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-background px-3 py-1 text-xs uppercase tracking-[0.08em] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="accent-gradient mt-8 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-white">
              {study.outcome}
            </p>
          </article>

          <article className="group overflow-hidden rounded-3xl border border-line bg-surface p-3 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-glow">
            <div className="overflow-hidden rounded-[1.3rem]">
              <Image
                src={study.image}
                alt={study.title}
                width={1200}
                height={900}
                priority
                className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </article>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-3xl font-semibold text-text">Challenge</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{study.challenge}</p>
          </article>

          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-3xl font-semibold text-text">Impact</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {study.impact.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-line bg-background px-4 py-4 transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow"
                >
                  <p className="font-heading text-2xl font-semibold text-text">{metric.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">{metric.label}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <article className="mt-8 rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
          <h2 className="font-heading text-3xl font-semibold text-text">Approach</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {study.approach.map((step, index) => (
              <li
                key={step}
                className="rounded-xl border border-line bg-background p-4 text-sm leading-relaxed text-muted transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow"
              >
                <span className="mr-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  Step {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </article>

        <article className="highlight-gradient mt-8 rounded-2xl border border-transparent p-7 sm:p-8">
          <h2 className="font-heading text-3xl font-semibold text-text">Need a similar outcome?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-base">
            I partner with teams to architect intelligent systems that improve speed, reliability, and decision clarity.
          </p>
          <div className="mt-5">
            <Link
              href="/#contact"
              className="btn-secondary inline-flex rounded-full px-5 py-2 text-sm font-semibold"
            >
              Start a conversation
            </Link>
          </div>
        </article>
      </Container>
    </main>
  );
}

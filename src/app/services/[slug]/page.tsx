import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { serviceDetails } from "@/lib/site-content";

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetails.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: `${service.title} Service`,
      description: service.summary,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = serviceDetails.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-20 pt-10 sm:pb-24 sm:pt-14">
      <Container>
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-text"
        >
          <span aria-hidden="true">{"<-"}</span>
          Back to services
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Service</p>
            <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight text-text sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{service.summary}</p>

            <p className="accent-gradient mt-8 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-white">
              Typical engagement length: {service.engagementLength}
            </p>
          </article>

          <article className="group overflow-hidden rounded-3xl border border-line bg-surface p-3 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-glow">
            <div className="overflow-hidden rounded-[1.3rem]">
              <Image
                src={service.image}
                alt={service.title}
                width={1200}
                height={900}
                priority
                className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </article>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-3xl font-semibold text-text">What This Includes</h2>
            <ul className="mt-5 space-y-3">
              {service.whatItIncludes.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-line bg-background px-4 py-3 text-sm leading-relaxed text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-3xl font-semibold text-text">Deliverables</h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-line bg-background px-4 py-3 text-sm leading-relaxed text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-3xl font-semibold text-text">Ideal For</h2>
            <ul className="mt-5 space-y-3">
              {service.idealFor.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-line bg-background px-4 py-3 text-sm leading-relaxed text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-3xl font-semibold text-text">Expected Outcomes</h2>
            <ul className="mt-5 space-y-3">
              {service.outcomes.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-line bg-background px-4 py-3 text-sm leading-relaxed text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <article className="highlight-gradient mt-8 rounded-2xl border border-transparent p-7 sm:p-8">
          <h2 className="font-heading text-3xl font-semibold text-text">Ready to scope this service?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-base">
            Share your context and constraints, and I will map the best engagement path for your team.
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

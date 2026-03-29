import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { insightDetails } from "@/lib/site-content";

type InsightDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return insightDetails.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: InsightDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = insightDetails.find((item) => item.slug === slug);

  if (!insight) {
    return {
      title: "Insight Not Found",
    };
  }

  return {
    title: insight.title,
    description: insight.summary,
  };
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const insight = insightDetails.find((item) => item.slug === slug);

  if (!insight) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-20 pt-10 sm:pb-24 sm:pt-14">
      <Container>
        <Link
          href="/#insights"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-text"
        >
          <span aria-hidden="true">{"<-"}</span>
          Back to insights
        </Link>

        <article className="mt-8 rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Insight</p>
          <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight text-text sm:text-5xl">
            {insight.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{insight.summary}</p>
          <p className="accent-gradient mt-8 rounded-xl border border-transparent px-4 py-4 text-sm leading-relaxed text-white">
            {insight.perspective}
          </p>
        </article>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-2xl font-semibold text-text">Key Shifts</h2>
            <ul className="mt-5 space-y-3">
              {insight.keyShifts.map((item) => (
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
            <h2 className="font-heading text-2xl font-semibold text-text">Playbook</h2>
            <ol className="mt-5 space-y-3">
              {insight.playbook.map((step, index) => (
                <li
                  key={step}
                  className="rounded-xl border border-line bg-background px-4 py-3 text-sm leading-relaxed text-muted"
                >
                  <span className="mr-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                    Step {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <h2 className="font-heading text-2xl font-semibold text-text">Common Pitfalls</h2>
            <ul className="mt-5 space-y-3">
              {insight.pitfalls.map((item) => (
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
          <h2 className="font-heading text-3xl font-semibold text-text">Want this applied to your team?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-base">
            I can translate this perspective into a concrete systems plan for your current operation.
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

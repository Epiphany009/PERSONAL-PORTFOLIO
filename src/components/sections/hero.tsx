import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { heroContent, heroMetrics, imageAssets } from "@/lib/site-content";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="accent-gradient absolute -left-24 -top-20 h-72 w-72 rounded-full opacity-30 blur-3xl" />
        <div className="brand-gradient absolute -right-24 top-16 h-80 w-80 rounded-full opacity-25 blur-3xl" />
        <div className="highlight-gradient absolute bottom-0 left-1/3 h-56 w-56 rounded-full opacity-20 blur-3xl" />
      </div>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-3xl">
            <Reveal>
              <p className="brand-gradient inline-flex rounded-full border border-transparent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
                {heroContent.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <div>
                <h1 className="brand-gradient mt-6 bg-clip-text font-heading text-4xl font-semibold leading-[1.06] text-transparent sm:text-6xl lg:text-7xl">
                  {heroContent.headline}
                </h1>
                <div className="brand-gradient mt-5 h-1 w-32 rounded-full sm:w-44" />
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-xl">
                {heroContent.supportingText}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="btn-secondary rounded-full px-7 py-3 text-sm font-semibold"
                >
                  View Work
                </a>
                <a
                  href="#contact"
                  className="btn-primary rounded-full px-7 py-3 text-sm font-semibold"
                >
                  Work With Me
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {heroMetrics.map((metric) => (
                  <article
                    key={metric.label}
                    className="rounded-xl border border-line bg-surface/90 px-4 py-4 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-glow"
                  >
                    <p className="font-heading text-2xl font-semibold text-text">{metric.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">{metric.label}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="group relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-line bg-surface/90 p-3 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
              <div className="accent-gradient absolute inset-x-8 top-2 h-20 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <Image
                  src={imageAssets.hero}
                  alt="Portrait of Udoch, AI systems builder and product strategist"
                  width={900}
                  height={1100}
                  priority
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 440px, (min-width: 640px) 70vw, 92vw"
                  className="aspect-[4/5] w-full object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute bottom-7 right-7 rounded-xl border border-line bg-surface/85 px-3 py-2 shadow-card backdrop-blur">
                <p className="text-xs uppercase tracking-[0.12em] text-text">System Builder</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

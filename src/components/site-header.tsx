import { Container } from "@/components/ui/container";
import { navItems, personalInfo } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-background/90 backdrop-blur-2xl">
      <Container className="flex h-20 items-center justify-between gap-6">
        <a
          href="#top"
          className="group inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_18px_rgba(37,99,235,0.55)]" />
          <span className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-text transition-colors group-hover:text-accent">
            {personalInfo.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors duration-300 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="btn-primary rounded-full px-5 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
        >
          Book Strategy Call
        </a>
      </Container>

      <Container className="pb-4 md:hidden">
        <nav aria-label="Mobile" className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-muted transition-all duration-300 hover:border-accent/50 hover:text-text hover:shadow-card"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}

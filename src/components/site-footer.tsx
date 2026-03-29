import { Container } from "@/components/ui/container";
import { personalInfo } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-10 sm:py-12">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-heading text-lg font-semibold text-text">{personalInfo.name}</p>
          <p className="mt-1 max-w-md text-sm text-muted">
            AI systems design, product strategy, and automation architecture for teams building at scale.
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <a
            href={personalInfo.linkedIn}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors duration-300 hover:text-text"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-muted transition-colors duration-300 hover:text-text"
          >
            Email
          </a>
          <a href="#top" className="text-muted transition-colors duration-300 hover:text-text">
            Back to Top
          </a>
        </div>
      </Container>
    </footer>
  );
}

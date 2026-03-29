import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export function SectionHeading({
  label,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
      <p className="brand-gradient inline-flex rounded-full border border-transparent px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
        {label}
      </p>
      <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-text sm:text-4xl lg:text-[2.8rem] lg:leading-[1.05]">
        {title}
      </h2>
      <div className={cn("brand-gradient mt-4 h-1 w-24 rounded-full", centered && "mx-auto")} />
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

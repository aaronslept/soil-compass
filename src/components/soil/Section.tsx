import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}

export function Section({ id, eyebrow, title, description, children, className, compact }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24",
        compact ? "py-12 md:py-16" : "py-20 md:py-28",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-6">
        {(eyebrow || title || description) && (
          <header className="mb-10 max-w-3xl reveal">
            {eyebrow && (
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-sage-deep)]">
                <span className="h-px w-8 bg-[var(--color-sage-deep)]/40" />
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">{description}</p>
            )}
          </header>
        )}
        <div className="reveal">{children}</div>
      </div>
    </section>
  );
}

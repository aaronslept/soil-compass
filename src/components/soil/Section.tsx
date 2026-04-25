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
        compact ? "py-8" : "py-10 md:py-14",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-6">
        {(eyebrow || title || description) && (
          <header className="mb-6 max-w-3xl">
            <div className="flex items-baseline gap-3 flex-wrap">
              {title && (
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">
                  {title}
                </h2>
              )}
              {eyebrow && (
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {eyebrow}
                </span>
              )}
            </div>
            {description && (
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
            )}
          </header>
        )}
        <div>{children}</div>
      </div>
    </section>
  );
}

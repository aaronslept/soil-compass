import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";

interface TopBarProps {
  readiness?: number;
}

export function TopBar({ readiness }: TopBarProps) {
  return (
    <div className="sticky top-0 z-50 w-full border-b border-border/60 bg-[var(--color-background)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <Compass className="h-5 w-5 text-[var(--color-soil)] transition-transform group-hover:rotate-12" />
          <span className="text-sm font-semibold tracking-tight text-foreground">SoilCompass</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            to="/about"
            className="text-muted-foreground hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            About
          </Link>
          {typeof readiness === "number" && (
            <div className="hidden md:flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Readiness</span>
              <span className="tabular text-sm font-semibold text-foreground">{readiness}</span>
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}

import { Link } from "@tanstack/react-router";

interface TopBarProps {
  readiness?: number;
}

export function TopBar({ readiness: _readiness }: TopBarProps = {}) {
  return (
    <div className="sticky top-0 z-50 w-full border-b border-border bg-[var(--color-background)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="text-sm font-semibold tracking-tight text-foreground">
          SoilCompass
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            Dashboard
          </Link>
          <Link
            to="/about"
            className="text-muted-foreground hover:text-foreground transition-colors"
            activeProps={{ className: "text-foreground" }}
          >
            About
          </Link>
        </nav>
      </div>
    </div>
  );
}

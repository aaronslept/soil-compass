import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[var(--color-background)] mt-16">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-[var(--color-soil)]" />
          <span className="text-sm font-semibold text-foreground">SoilCompass</span>
        </div>
        <div className="text-xs text-muted-foreground max-w-md">
          Demo data — for illustration only. Not a substitute for a certified soil test or local
          agronomist advice.
        </div>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Dashboard</Link>
          <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
          <span className="text-xs">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

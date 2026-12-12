import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t px-6 py-4 text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <span>© 2026 EduCareer AI · AI-Powered Education & Career Intelligence</span>
        <Link to="/docs" className="font-medium text-primary hover:underline">Project Docs & Architecture</Link>
      </div>
    </footer>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/curriculum";

export function ProjectList({ limit }: { limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <ul className="border-t border-border">
      {list.map((p, i) => (
        <li key={p.slug}>
          <Link
            to="/projects/$slug"
            params={{ slug: p.slug }}
            className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-start gap-3 border-b border-border py-7 sm:grid-cols-[4rem_minmax(0,1fr)_10rem_auto]"
          >
            <span className="pt-1 font-mono text-sm text-highlight">
              P{String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="block text-xl font-medium tracking-tight group-hover:text-interactive sm:text-2xl">
                {p.title}
              </span>
              <span className="mt-2 block font-mono text-xs text-muted-foreground sm:hidden">
                {p.tag} · {p.level}
              </span>
            </span>
            <span className="hidden pt-1.5 font-mono text-xs text-muted-foreground sm:block">
              {p.tag}
              <br />
              {p.level}
            </span>
            <ArrowUpRight className="mt-1.5 h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-interactive" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

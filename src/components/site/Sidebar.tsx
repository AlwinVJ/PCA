import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight, Home, FolderKanban } from "lucide-react";
import { useEffect, useState } from "react";
import type * as React from "react";
import { modules } from "@/lib/curriculum";
import { LogoMark } from "./Logo";
import { cn } from "@/lib/utils";

function moduleHref(slug: string) {
  return slug === "projects" ? "/projects" : `/learn/${slug}`;
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const activeModule = modules.find((m) => path.startsWith(moduleHref(m.slug)));
  const activeModuleSlug = activeModule?.slug;
  const [open, setOpen] = useState<string | undefined>(activeModuleSlug);
  useEffect(() => {
    if (activeModuleSlug) setOpen(activeModuleSlug);
  }, [activeModuleSlug]);

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-3 px-6 pt-7 pb-6">
        <LogoMark className="h-9 w-9 shrink-0" />
        <span className="min-w-0 leading-tight">
          <span className="block text-[0.95rem] font-semibold text-sidebar-accent-foreground">
            PCA
          </span>
          <span className="block font-mono text-[0.7rem] uppercase tracking-[0.18em] text-pale/80">
            Learning Platform
          </span>
        </span>
      </Link>

      <nav aria-label="Course" className="no-scrollbar flex-1 overflow-y-auto px-3 pb-6">
        <p className="px-3 pb-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-pale/60">
          Overview
        </p>
        <Link
          to="/"
          onClick={onNavigate}
          className={cn(
            "mb-5 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent",
            path === "/" && "bg-sidebar-accent text-sidebar-accent-foreground",
          )}
        >
          <Home className="h-4 w-4" /> Home
        </Link>

        <p className="px-3 pb-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-pale/60">
          Modules
        </p>
        <ul className="space-y-0.5">
          {modules.map((m) => {
            const isOpen = open === m.slug;
            const isActive = activeModule?.slug === m.slug;
            return (
              <li key={m.slug}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? undefined : m.slug)}
                  className={cn(
                    "group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-sidebar-accent",
                    isActive && "text-sidebar-accent-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-xs",
                      isActive ? "text-interactive" : "text-pale/50",
                    )}
                  >
                    {m.num}
                  </span>
                  <span className="leading-snug">{m.title}</span>
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 shrink-0 opacity-60 transition-transform",
                      isOpen && "rotate-90",
                    )}
                  />
                </button>
                {isOpen && (
                  <ul className="mt-1 mb-3 ml-[1.35rem] border-l border-sidebar-border">
                    <li>
                      <ModuleLink
                        slug={m.slug}
                        onClick={onNavigate}
                        className={cn(
                          "-ml-px block border-l-2 border-transparent py-1.5 pr-2 pl-4 text-[0.8rem] text-pale/70 hover:text-sidebar-accent-foreground",
                          path === moduleHref(m.slug) && "border-interactive text-interactive",
                        )}
                      >
                        Module overview
                      </ModuleLink>
                    </li>
                    {m.topics.map((tp) => {
                      const href = `${moduleHref(m.slug)}/${tp.slug}`;
                      const active = path === href;
                      return (
                        <li key={tp.slug}>
                          <TopicLink
                            module={m.slug}
                            topic={tp.slug}
                            onClick={onNavigate}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "-ml-px block border-l-2 border-transparent py-1.5 pr-2 pl-4 text-[0.8rem] leading-snug text-sidebar-foreground/80 transition-colors hover:text-sidebar-accent-foreground",
                              active && "border-interactive font-medium text-interactive",
                            )}
                          >
                            {tp.title}
                          </TopicLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-sidebar-border px-6 py-5">
        <Link
          to="/projects"
          onClick={onNavigate}
          className="mb-4 flex items-center gap-2 text-sm hover:text-sidebar-accent-foreground"
        >
          <FolderKanban className="h-4 w-4 text-interactive" /> Practical projects
        </Link>
        <div className="flex items-baseline justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-pale/60">
          <span>Course completion</span>
          <span>—%</span>
        </div>
        <div className="mt-2 h-1 rounded-full bg-sidebar-accent">
          <div className="h-1 w-0 rounded-full bg-interactive" />
        </div>
        <p className="mt-2 text-[0.72rem] text-pale/50">Progress tracking coming soon</p>
      </div>
    </div>
  );
}

type LinkProps = {
  className?: string;
  onClick?: (() => void) | undefined;
  children: React.ReactNode;
  "aria-current"?: "page" | undefined;
};

function ModuleLink({ slug, ...rest }: LinkProps & { slug: string }) {
  return slug === "projects" ? (
    <Link to="/projects" {...rest} />
  ) : (
    <Link to="/learn/$module" params={{ module: slug }} {...rest} />
  );
}

function TopicLink({ module, topic, ...rest }: LinkProps & { module: string; topic: string }) {
  return module === "projects" ? (
    <Link to="/projects/$slug" params={{ slug: topic }} {...rest} />
  ) : (
    <Link to="/learn/$module/$topic" params={{ module, topic }} {...rest} />
  );
}

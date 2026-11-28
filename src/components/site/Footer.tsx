import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Logo";
import { Wave } from "./Wave";

export function Footer() {
  return (
    <footer className="relative mt-24 bg-deep text-deep-foreground">
      <Wave className="absolute -top-px left-0 h-10 w-full rotate-180 text-background" />
      <div className="w-full max-w-[1680px] grid gap-10 px-4 pt-20 pb-12 sm:px-6 md:px-8 lg:px-10 xl:px-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="h-8 w-8" />
            <span className="font-semibold">PCA Learning Platform</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-deep-foreground/70">
            A study of Principal Component Analysis — from vectors to working implementations.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-interactive">Learn</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                to="/learn/$module"
                params={{ module: "introduction" }}
                className="hover:text-pale"
              >
                Introduction
              </Link>
            </li>
            <li>
              <Link
                to="/learn/$module"
                params={{ module: "mathematical-foundations" }}
                className="hover:text-pale"
              >
                Mathematics
              </Link>
            </li>
            <li>
              <Link
                to="/learn/$module"
                params={{ module: "algorithm" }}
                className="hover:text-pale"
              >
                Algorithm
              </Link>
            </li>
            <li>
              <Link to="/projects" className="hover:text-pale">
                Projects
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-interactive">
            Resources
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                to="/learn/$module"
                params={{ module: "terminology" }}
                className="hover:text-pale"
              >
                Glossary
              </Link>
            </li>
            <li>
              <Link
                to="/learn/$module"
                params={{ module: "references" }}
                className="hover:text-pale"
              >
                References
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="w-full max-w-[1680px] border-t border-deep-foreground/15 px-4 py-6 font-mono text-xs text-deep-foreground/50 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        λ₁ ≥ λ₂ ≥ … ≥ λₙ · © {new Date().getFullYear()}
      </div>
    </footer>
  );
}

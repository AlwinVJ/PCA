import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route as RootRoute } from "@/routes/__root";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches all interactive lab stage routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const stages = [
      "dataset-exploration",
      "mean-centering",
      "covariance",
      "eigenvectors-and-eigenvalues",
      "principal-components",
      "data-projection",
      "explained-variance",
      "reconstruction",
    ];

    for (const stage of stages) {
      const matches = router.matchRoutes(`/lab/${stage}`);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
      expect(matches.some((m) => m.routeId === "/lab/$stage")).toBe(true);
    }
  });

  it("configures complete base-aware favicon and apple-touch-icon links", async () => {
    const headResult = await RootRoute.options.head?.({} as never);
    const links = headResult?.links ?? [];
    const iconLinks = links.filter(
      (link): link is { rel: string; href: string; type?: string; sizes?: string } =>
        typeof link === "object" &&
        link !== null &&
        "rel" in link &&
        (link.rel === "icon" || link.rel === "apple-touch-icon"),
    );

    expect(iconLinks).toHaveLength(5);
    expect(iconLinks.some((l) => l.href.includes("favicon.ico"))).toBe(true);
    expect(
      iconLinks.some((l) => l.href.includes("favicon.svg") && l.type === "image/svg+xml"),
    ).toBe(true);
    expect(iconLinks.some((l) => l.href.includes("favicon-32x32.png") && l.sizes === "32x32")).toBe(
      true,
    );
    expect(iconLinks.some((l) => l.href.includes("favicon-16x16.png") && l.sizes === "16x16")).toBe(
      true,
    );
    expect(
      iconLinks.some(
        (l) => l.rel === "apple-touch-icon" && l.href.includes("apple-touch-icon.png"),
      ),
    ).toBe(true);
  });
});

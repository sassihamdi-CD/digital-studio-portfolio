import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("opens a case study independently of the work overview", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/work/project-example");
    expect(matches.at(-1)?.routeId).toBe("/work_/$projectId");
    expect(matches.some(match => match.routeId === "/work")).toBe(false);
  });
  it("opens a service detail independently of the services overview", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/services/mobile-app-development");
    expect(matches.at(-1)?.routeId).toBe("/services_/$slug");
    expect(matches.some(match => match.routeId === "/services")).toBe(false);
  });
  it.each(["/services", "/work", "/about", "/sassi-hamdi", "/contact"])("resolves menu destination %s to its own page", path => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

// ADDED (harness, 2026-12-08): the Components and surfaces sub-pages (React docs pages, Angular tab code), one
// URL path each in this app. Every sub-page puts its own provideGenerativeUI in the ROOT providers, as its doc
// says, so each one is its own root: src/main.ts picks the root by the URL path at bootstrap. "/" stays the
// main page's root (app.ts / app.config.ts), unchanged.
//
// Runtime (React precedent): deepagents-js/react points these sub-pages at the repo's own runtime and Deep Agent
// (runtimeUrl="/api/copilotkit", agent sample_agent), not the main page's TanStack server. Here that is
// frontend/server.ts on :8600, whose `default` agent is the Deep Agents graph `sample_agent` (backend/agent.ts).
import type { ApplicationConfig, Type } from "@angular/core";

export interface SubPage {
  App: Type<unknown>;
  appConfig: ApplicationConfig;
}

export const SUB_PAGES: Record<string, () => Promise<SubPage>> = {
  "/surfaces": () => import("./surfaces/page").then((m) => m.page()),
  "/catalogs": () => import("./catalogs/page").then((m) => m.page()),
  "/standard-catalog": () => import("./standard-catalog/page").then((m) => m.page()),
  "/state-and-actions": () => import("./state-and-actions/page").then((m) => m.page()),
  "/theming": () => import("./theming/page").then((m) => m.page()),
  "/transports": () => import("./transports/page").then((m) => m.page()),
  "/markdown-mode": () => import("./markdown-mode/page").then((m) => m.page()),
  "/from-a2ui": () => import("./from-a2ui/page").then((m) => m.page()),
};

/** A sub-page whose modules throw while loading: show the error as a reader sees it in the console. */
export function showLoadError(err: unknown): void {
  const pre = document.createElement("pre");
  pre.setAttribute("role", "alert");
  pre.style.cssText = "margin:16px;padding:12px;border:1px solid #fca5a5;background:#fef2f2;color:#991b1b;white-space:pre-wrap;font-size:13px";
  pre.textContent = `This page failed to load:\n${err instanceof Error ? `${err.name}: ${err.message}` : String(err)}`;
  document.body.appendChild(pre);
}

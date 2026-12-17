/**
 * HARNESS: the nav and the route headers read from here. A page's status lives
 * only in ../../assignment.json (read by lib/assignment.ts); this file says where
 * each doc page is implemented.
 *
 * Route paths mirror the doc URLs under https://docs.copilotkit.ai/google-adk-js.
 * Each section's entries live in `./nav/<section>.ts`; this file assembles them.
 */

import { routes as basics } from "./nav/basics";
import { routes as capabilities } from "./nav/capabilities";
import { routes as genui } from "./nav/genui";
import { routes as interactivity } from "./nav/interactivity";

export const DOCS_BASE = "https://docs.copilotkit.ai/google-adk-js";
export const DOCS_ROOT = `${DOCS_BASE}/quickstart`;

export interface RouteMeta {
  /** assignment.json page id. */
  id: string;
  path: string;
  title: string;
  /** Path under DOCS_BASE, e.g. "/frontend-tools". */
  docPath: string;
  summary: string;
  /** The doc sidebar folder the page sits in. */
  folder?: string;
  /** Owns a live surface at `<path>/demo-chat`. */
  hasDemo?: boolean;
  /** The demo's doc code mounts its own CopilotKit provider (root Inspector is switched off there). */
  nestedProvider?: boolean;
  /** Repo-relative files shown on the route page (the doc's code as implemented here). */
  files?: string[];
}

export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return `${route.path}/demo-chat`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

export const NAV: NavGroup[] = [
  {
    title: "Getting Started",
    routes: [
      {
        id: "quickstart",
        path: "/quickstart",
        title: "Quickstart",
        docPath: "/quickstart",
        summary:
          "An ADK JS agent (gemini-3.8-flash) run by ADKJSAgent inside the Next.js Copilot Runtime, with Intelligence, driven by a CopilotSidebar.",
        hasDemo: true,
        files: [
          "frontend/next.config.ts",
          "frontend/src/app/api/copilotkit/[[...slug]]/route.ts",
          "frontend/src/copilotkit/agents.ts",
          "frontend/src/components/providers.tsx",
          "frontend/src/app/layout.tsx",
          "frontend/src/app/quickstart/demo-chat/page.tsx",
        ],
      },
    ],
  },
  { title: "Basics", routes: basics },
  { title: "Generative UI", routes: genui },
  { title: "Interactivity", routes: interactivity },
  { title: "Agent capabilities", routes: capabilities },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `${DOCS_BASE}${route.docPath}`;
}

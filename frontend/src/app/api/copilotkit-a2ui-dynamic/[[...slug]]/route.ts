/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/a2ui/dynamic-schema
 * Banner: "Not available for ADK JS yet." The page's catalog files (definitions.ts, renderers.tsx,
 * catalog.ts) and its provider code are empty for ADK JS. Its catalog-free path is one line of
 * prose: "No catalog? Turn it on from the runtime instead with `a2ui: { injectA2UITool: true }`."
 * This is the Quickstart's runtime (unchanged) plus that option.
 */
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

import { agents } from "@/copilotkit/agents"; // CHANGED: HARNESS: the Quickstart's agent + every page's agent ids (a2ui_dynamic: groups/genui-a2ui.ts)

const runtime = new CopilotRuntime({
  agents, // CHANGED: HARNESS: the Quickstart's agents (src/copilotkit/agents.ts)
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Demo only: the browser sends no x-user-id header, so all visitors share
  // one "anonymous" history. Before you deploy, return the verified session user.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
  a2ui: { injectA2UITool: true }, // ADDED: the page's prose ("No catalog? Turn it on from the runtime instead with ...")
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-dynamic", // CHANGED: HARNESS: this page's own route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;

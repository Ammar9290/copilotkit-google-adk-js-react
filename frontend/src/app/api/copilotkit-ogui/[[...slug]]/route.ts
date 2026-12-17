/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/open-generative-ui
 * "Enable it in the runtime": "Set `openGenerativeUI` on your `CopilotRuntime`. List the agents
 * that can generate UI:" and then NO code on the ADK JS page (banner: "Not available for ADK JS
 * yet"). This is the Quickstart's runtime (app/api/copilotkit/[[...slug]]/route.ts, unchanged)
 * plus that one option, written from the prose and the runtime's type
 * (`openGenerativeUI?: boolean | { agents?: string[] }`).
 */
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

import { agents } from "@/copilotkit/agents"; // CHANGED: HARNESS: the Quickstart's agent (my_agent) + every page's agent ids

const runtime = new CopilotRuntime({
  agents, // CHANGED: HARNESS: the Quickstart's `agents: { my_agent: new ADKJSAgent({...}) }` (src/copilotkit/agents.ts)
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Demo only: the browser sends no x-user-id header, so all visitors share
  // one "anonymous" history. Before you deploy, return the verified session user.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
  openGenerativeUI: { agents: ["my_agent"] }, // ADDED: the page's prose ("Set openGenerativeUI ... List the agents"); its code block is empty for ADK JS
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-ogui", // CHANGED: HARNESS: this page's own route
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;

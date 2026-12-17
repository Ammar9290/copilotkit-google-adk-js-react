/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/mcp-apps
 * "MCP Apps with Intelligence": the page's only runtime code (its "Wire the runtime to your MCP
 * server(s)" step shows no code on the ADK JS page). Verbatim, except: the page's agent is a
 * BuiltInAgent on OpenAI, not an ADK JS agent, so the Quickstart's ADK agents are added next to it
 * and the demo chats with `my_agent`; the basePath is this page's own route.
 */
import {
  BuiltInAgent,
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";

import { agents } from "@/copilotkit/agents"; // ADDED: HARNESS: the Quickstart's ADK JS agent (my_agent)

const agent = new BuiltInAgent({
  model: "openai/gpt-6-luna",
  prompt: "You are a helpful assistant.",
});

const runtime = new CopilotRuntime({
  agents: { ...agents, default: agent }, // CHANGED: HARNESS: was `{ default: agent }`; adds the Quickstart's ADK JS agents (the demo uses my_agent)
  // Intelligence stores threads and runs. Do not pass `runner` as well.
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Replace this fixed user with the user from your verified session.
  identifyUser: () => ({ id: "demo-user", name: "Demo User" }),
  // Unchanged from the in-memory setup.
  mcpApps: {
    servers: [
      {
        type: "http",
        url: "https://mcp.excalidraw.com/mcp",
        serverId: "excalidraw",
      },
    ],
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-mcp-apps", // CHANGED: HARNESS: was "/api/copilotkit" (this page's own route)
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;

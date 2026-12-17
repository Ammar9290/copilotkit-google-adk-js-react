/**
 * https://docs.copilotkit.ai/google-adk-js/headless-threads, "Configure your Runtime with
 * CopilotKit Intelligence" (server.ts). The page's runtime registers its agent as `default`
 * and resolves the user with verifyAppSession, so it gets its own route (basePath below).
 */
import { ADKJSAgent } from "@ag-ui/adk-js"; // ADDED: `agent` is never defined on the page
import { Agent as AdkAgent, InMemorySessionService } from "@google/adk"; // ADDED
import { createCopilotRuntimeHandler } from "@copilotkit/runtime/v2"; // ADDED: the Quickstart's handler

// ADDED: `agent` is never defined on the page; the Quickstart's ADKJSAgent (same ADK Agent, same setup)
const agent = new ADKJSAgent({
  appName: "demo_app",
  agent: new AdkAgent({ name: "assistant", model: "gemini-3.8-flash", instruction: "Be helpful and fun!" }),
  sessionService: new InMemorySessionService(),
  userId: "demo_user",
});

// ADDED: `verifyAppSession` is never defined on the page (your own auth); a stand-in demo user
async function verifyAppSession(_request: Request) {
  return { user: { id: "anonymous", name: "Anonymous" } };
}

//#region server (server.ts)
import {
  CopilotKitIntelligence,
  CopilotRuntime,
} from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: agent,
  },
  // Without `intelligence` the runtime runs in SSE mode and the thread
  // UI has nothing to list — chat still works, so this fails quietly.
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Required alongside `intelligence`: threads are scoped per user, and
  // the runtime throws at startup without it. Resolve the real
  // signed-in user — see Thread & History Lifecycle.
  identifyUser: async (request) => {
    const session = await verifyAppSession(request);
    if (!session?.user) throw new Error("Unauthorized");
    return { id: session.user.id, name: session.user.name };
  },
  // Each new thread is named from its first user message.
  // For a short title from a model, pass { model: "openai/gpt-5-mini" }.
  // Set to false to disable:
  // generateThreadNames: false,

  // Optional: tune thread lock behavior
  // lockTtlSeconds: 20,              // Lock TTL (default 20s, max 3600s)
  // lockHeartbeatIntervalSeconds: 15, // Heartbeat interval (default 15s, max 3000s)
  // lockKeyPrefix: "my-app",          // Custom Redis key prefix for the lock
});
//#endregion

// ADDED: the Quickstart's handler, basePath for this page's route
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-headless-threads",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;

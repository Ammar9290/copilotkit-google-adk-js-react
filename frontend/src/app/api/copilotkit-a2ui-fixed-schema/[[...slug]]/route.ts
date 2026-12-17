/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/a2ui/fixed-schema
 * "Turn off tool injection on the runtime" (app/api/copilotkit/route.ts): the `runtime` literal is
 * verbatim. The page never defines `agent` for ADK JS (no display_flight tool, no flight schema),
 * and shows no imports or handler: those lines are ADDED.
 */
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2"; // ADDED: not on the page

import { agents } from "@/copilotkit/agents"; // ADDED: HARNESS

const agent = agents["a2ui-fixed-schema"]; // ADDED: the page never defines `agent` (groups/genui-a2ui.ts: the Quickstart agent)

const runtime = new CopilotRuntime({
  agents: { "a2ui-fixed-schema": agent },
  a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] },
});

// ADDED: not on the page (the Quickstart's handler shape; basePath is this page's route)
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-a2ui-fixed-schema",
});

export const GET = handler;
export const POST = handler;

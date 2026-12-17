import "server-only";

import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

/**
 * HARNESS: every agent the shared runtime (/api/copilotkit) serves.
 * `my_agent` is the Quickstart's, verbatim. Pages that register their own agent
 * ids add them in ./groups/<section>.ts; pages whose doc publishes its own
 * runtime route have one under app/api/copilotkit-<page>/.
 */

//#region quickstart-agent
const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Be helpful and fun!",
});
//#endregion

import { agents as basicsAgents } from "./groups/basics"; // ADDED: HARNESS: Basics pages' agent ids
import { agents as genuiAgents } from "./groups/genui"; // ADDED: HARNESS: Generative UI pages' agent ids
import { agents as genuiDeclarativeAgents } from "./groups/genui-declarative"; // ADDED: HARNESS: Components and surfaces evidence agent
import { agents as genuiA2uiAgents } from "./groups/genui-a2ui"; // ADDED: HARNESS: A2UI pages' agents (none given by the docs)
import { agents as interactivityAgents } from "./groups/interactivity"; // ADDED: HARNESS: Shared state / HITL / Sub-agents pages' agent ids

export const agents = {
  ...basicsAgents, // CHANGED: HARNESS: Basics pages' agents (groups/basics.ts)
  ...genuiAgents, // CHANGED: HARNESS: Generative UI pages' agents (groups/genui.ts)
  ...genuiDeclarativeAgents, // CHANGED: HARNESS: Components and surfaces evidence agent (groups/genui-declarative.ts)
  ...genuiA2uiAgents, // CHANGED: HARNESS: A2UI pages' agents (groups/genui-a2ui.ts)
  ...interactivityAgents, // CHANGED: HARNESS: Shared state / HITL / Sub-agents pages' agents (groups/interactivity.ts)
  my_agent: new ADKJSAgent({
    appName: "demo_app",
    agent,
    sessionService: new InMemorySessionService(),
    // ADK keeps sessions per user. Resolve the id from your own auth.
    userId: "demo_user",
  }),
};

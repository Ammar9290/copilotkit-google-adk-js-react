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

export const agents = {
  my_agent: new ADKJSAgent({
    appName: "demo_app",
    agent,
    sessionService: new InMemorySessionService(),
    // ADK keeps sessions per user. Resolve the id from your own auth.
    userId: "demo_user",
  }),
};

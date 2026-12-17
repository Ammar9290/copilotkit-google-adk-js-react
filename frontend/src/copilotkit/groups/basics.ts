import "server-only";

import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

/**
 * HARNESS: agents for the Basics pages. Each wraps the page's ADK `Agent` in the
 * Quickstart's ADKJSAgent setup (appName / session service / userId unchanged).
 */

//#region frontend-tools-agent (https://docs.copilotkit.ai/google-adk-js/frontend-tools, "Tell the model when to call it")
const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction:
    "You are a helpful assistant. When the user asks to change the " +
    "background, call change_background with a CSS background value.",
});
//#endregion

// ADDED: HARNESS evidence only, used by the reasoning pages' "harness: includeThoughts" tab.
// Neither reasoning page gives any ADK JS agent config; this is the Quickstart agent plus Gemini's
// thinkingConfig.includeThoughts, to check whether the card renders once the model streams thoughts.
const thinkingAgent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Be helpful and fun!",
  generateContentConfig: { thinkingConfig: { includeThoughts: true } }, // ADDED
});

export const agents = {
  // CHANGED: the page says "Keep your agent as it is" (the Quickstart's my_agent with this instruction); own id here so my_agent stays the Quickstart's
  frontend_tools: new ADKJSAgent({
    appName: "demo_app",
    agent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
  // ADDED: see thinkingAgent above
  harness_thinking: new ADKJSAgent({
    appName: "demo_app",
    agent: thinkingAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
};

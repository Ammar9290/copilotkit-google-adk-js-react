import "server-only";

import { ADKJSAgent } from "@ag-ui/adk-js";

/**
 * HARNESS: agents for the Generative UI pages. Each doc snippet sits between
 * #region markers, verbatim; each wraps the page's ADK `Agent` in the
 * Quickstart's ADKJSAgent setup (appName / session service / userId unchanged),
 * as the pages say ("Register `agent` with `ADKJSAgent`, as in the quickstart").
 * The pages put this code in app/api/copilotkit/[[...slug]]/route.ts; here it
 * lives in one module per section and is spread into the shared runtime.
 */

import { InMemorySessionService } from "@google/adk"; // ADDED: the Quickstart's ADKJSAgent setup

//#region tool-based-agent (https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-based, "Tell the model when to call it")
import { Agent } from "@google/adk";

const agent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction:
    "You are a helpful assistant. When the user asks to change the " +
    "background, call change_background with a CSS background value.",
});
//#endregion

const toolBasedAgent = agent; // ADDED: the next snippets reuse the names `agent` / imports

//#region tool-rendering-agent (https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-rendering, "The backend tool definition")
import { FunctionTool } from "@google/adk"; // CHANGED: was `import { Agent, FunctionTool } from "@google/adk";` (Agent already imported above)
import { z } from "zod";

const getWeather = new FunctionTool({
  name: "get_weather",
  description: "Get the current weather for a location.",
  parameters: z.object({
    location: z.string().describe("The city or place to look up."),
  }),
  execute: ({ location }) => ({
    city: location,
    temperature: 22,
    humidity: 45,
    wind_speed: 12,
    conditions: "Sunny",
  }),
});

const toolRenderingAgent = new Agent({ // CHANGED: was `const agent = new Agent({` (name taken by the snippet above)
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Use get_weather for weather questions, then answer in one sentence.",
  tools: [getWeather],
});
//#endregion

//#region state-rendering-tool (https://docs.copilotkit.ai/google-adk-js/generative-ui/state-rendering, "Write state from a tool")
// CHANGED: `import { Agent, FunctionTool } from "@google/adk"; import { z } from "zod";` already imported above
const setNotes = new FunctionTool({
  name: "set_notes",
  description: "Replace the notes shown in the app with the full updated list.",
  parameters: z.object({ notes: z.array(z.string()) }),
  execute: ({ notes }, context) => {
    context?.state.set("notes", notes);
    return { status: "success" };
  },
});
//#endregion

//#region state-rendering-agent (https://docs.copilotkit.ai/google-adk-js/generative-ui/state-rendering, "Read the UI's state in the instruction")
const stateRenderingAgent = new Agent({ // CHANGED: was `const agent = new Agent({` (name taken by the snippet above)
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: `You are a helpful assistant.
The user's preferences: {preferences?}
Follow them in every answer.
The current notes: {notes?}
When the user asks you to remember something, call set_notes with the full
updated list of notes.`,
  tools: [setNotes],
});
//#endregion

// CHANGED: ids per page so my_agent stays the Quickstart's
export const agents = {
  tool_based: new ADKJSAgent({
    appName: "demo_app",
    agent: toolBasedAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
  tool_rendering: new ADKJSAgent({
    appName: "demo_app",
    agent: toolRenderingAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
  state_rendering: new ADKJSAgent({
    appName: "demo_app",
    agent: stateRenderingAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
};

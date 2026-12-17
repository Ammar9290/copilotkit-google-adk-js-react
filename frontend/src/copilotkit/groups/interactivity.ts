import "server-only";

import { ADKJSAgent } from "@ag-ui/adk-js";

/**
 * HARNESS: agents for the Interactivity pages (Shared state, Human-in-the-loop) and Sub-agents.
 * Each doc snippet sits between #region markers, verbatim; each wraps the page's ADK `Agent` in
 * the Quickstart's ADKJSAgent setup (appName / session service / userId unchanged), as the pages
 * say ("Register `agent` with `ADKJSAgent`, as in the quickstart"). The pages put this code in
 * app/api/copilotkit/[[...slug]]/route.ts; here it lives in one module and is spread into the
 * shared runtime (copilotkit/agents.ts). Headless Interrupts publishes its own route
 * (app/api/copilotkit-headless-interrupts). Pages with no ADK JS agent (Render agent state in
 * your app, the HITL book_call step, Governed actions, WebMCP) run on the Quickstart's `my_agent`.
 */

import { InMemorySessionService } from "@google/adk"; // ADDED: the Quickstart's ADKJSAgent setup

//#region shared-state-tool (https://docs.copilotkit.ai/google-adk-js/shared-state, "Write state from a tool")
import { Agent, FunctionTool } from "@google/adk";
import { z } from "zod";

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

//#region shared-state-agent (https://docs.copilotkit.ai/google-adk-js/shared-state, "Read the UI's state in the instruction")
const agent = new Agent({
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

const sharedStateAgent = agent; // ADDED: the next snippets reuse the name `agent`

//#region agent-readonly-agent (https://docs.copilotkit.ai/google-adk-js/shared-state/agent-readonly, "Read CopilotKit context before each model call")
import { AG_UI_CONTEXT_KEY } from "@ag-ui/adk-js";
import { type ReadonlyContext } from "@google/adk"; // CHANGED: was `import { Agent, type ReadonlyContext } from "@google/adk";` (Agent imported above)

type ContextEntry = { description: string; value: string };

function instruction(context: ReadonlyContext) {
  const entries = context.state.get<ContextEntry[]>(AG_UI_CONTEXT_KEY) ?? [];
  const lines = entries.map((entry) => `${entry.description}: ${entry.value}`);
  return [
    "Help the user using the following read-only application context.",
    ...lines,
  ].join("\n");
}

const readonlyAgent = new Agent({ // CHANGED: was `const agent = new Agent({` (name taken above)
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction,
});
//#endregion

//#region hitl-scheduler (https://docs.copilotkit.ai/google-adk-js/human-in-the-loop, "Pause the run in your agent (useInterrupt)"; same on /human-in-the-loop/useInterrupt)
import { requestInputTool } from "@google/adk"; // CHANGED: was `import { Agent, requestInputTool } from "@google/adk";` (Agent imported above)

const schedulerAgent = new Agent({ // CHANGED: was `const agent = new Agent({` (name taken above)
  name: "scheduler",
  model: "gemini-3.8-flash",
  instruction: `You schedule meetings.
When the user asks to book a meeting without an exact time, call
adk_request_input once. Its message must name the meeting topic and ask the
user to pick a time. After the user answers, confirm the chosen_label. If the
answer says cancelled, say the meeting was not booked.`,
  tools: [requestInputTool],
});
//#endregion

//#region hitl-file-manager (https://docs.copilotkit.ai/google-adk-js/human-in-the-loop, "Ask before a tool runs"; same on /human-in-the-loop/useInterrupt)
// CHANGED: `import { Agent, FunctionTool } from "@google/adk"; import { z } from "zod";` already imported above

const deleteFile = new FunctionTool({
  name: "delete_file",
  description: "Delete a file from the workspace.",
  parameters: z.object({ path: z.string() }),
  requireConfirmation: true,
  execute: ({ path }) => ({ deleted: path }),
});

const fileManagerAgent = new Agent({ // CHANGED: was `const agent = new Agent({` (name taken above)
  name: "file_manager",
  model: "gemini-3.8-flash",
  instruction:
    "You manage files. Use delete_file when the user asks to delete one. " +
    "If the call is rejected, tell the user the file was kept.",
  tools: [deleteFile],
});
//#endregion

//#region subagents-agent (https://docs.copilotkit.ai/google-adk-js/multi-agent/subagents, "Expose each sub-agent as a tool")
import { randomUUID } from "node:crypto";
import { AgentTool } from "@google/adk"; // CHANGED: was `import { Agent, AgentTool } from "@google/adk";` (Agent imported above)

const researchAgent = new Agent({
  name: "research_agent",
  model: "gemini-3.8-flash",
  description: "Gathers three to five key facts about a topic.",
  instruction: "Return three to five short, factual bullet points about the request.",
});

const writingAgent = new Agent({
  name: "writing_agent",
  model: "gemini-3.8-flash",
  description: "Writes a short paragraph from a brief and facts.",
  instruction: "Write one clear paragraph from the facts in the request.",
});

const critiqueAgent = new Agent({
  name: "critique_agent",
  model: "gemini-3.8-flash",
  description: "Reviews a draft and suggests two improvements.",
  instruction: "Suggest two concrete improvements to the draft in the request.",
});

type Delegation = { id: string; agent: string; task: string; result: string };

const supervisorAgent = new Agent({ // CHANGED: was `const agent = new Agent({` (name taken above)
  name: "supervisor",
  model: "gemini-3.8-flash",
  instruction: `You coordinate three sub-agents. For a writing request, call
research_agent, then writing_agent with the facts, then critique_agent with
the draft. Then give the user the final text.`,
  tools: [
    new AgentTool({ agent: researchAgent }),
    new AgentTool({ agent: writingAgent }),
    new AgentTool({ agent: critiqueAgent }),
  ],
  afterToolCallback: ({ tool, args, context, response }) => {
    const id = context.functionCallId ?? randomUUID();
    const log = context.state.get<Delegation[]>("delegations") ?? [];
    context.state.set("delegations", [
      ...log.filter((entry) => entry.id !== id),
      {
        id,
        agent: tool.name,
        task: String(args.request ?? ""),
        result: String(response.result ?? ""),
      },
    ]);
    return undefined;
  },
});
//#endregion

// ADDED: the Quickstart's ADKJSAgent setup around each page's agent
const adk = (a: Agent) =>
  new ADKJSAgent({
    appName: "demo_app",
    agent: a,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  });

// CHANGED: ids per page so my_agent stays the Quickstart's
export const agents = {
  shared_state: adk(sharedStateAgent),
  agent_readonly: adk(readonlyAgent),
  hitl_scheduler: adk(schedulerAgent),
  hitl_file_manager: adk(fileManagerAgent),
  subagents: adk(supervisorAgent),
};

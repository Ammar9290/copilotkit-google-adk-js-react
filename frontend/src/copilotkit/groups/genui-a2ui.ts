import "server-only";

import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

/**
 * ADDED (whole file): agents for Generative UI › Declarative › A2UI. Both pages carry the banner
 * "Not available for ADK JS yet" and give NO ADK JS agent.
 *
 * - `a2ui_dynamic` (Dynamic Schema): the page's "Agent setup" is prose only: "Tell the model in its
 *   instructions when to call `generate_a2ui`, for example for any answer that needs a dashboard,
 *   a card layout, or a chart." Its only agent tool code is LangChain Python. This is the
 *   Quickstart agent with that instruction added.
 * - `a2ui-fixed-schema` (Fixed Schema): the page's runtime snippet registers
 *   `agents: { "a2ui-fixed-schema": agent }` but never defines `agent`, and its `display_flight`
 *   tool / flight schema are not shown for ADK JS. This is the Quickstart agent, unchanged
 *   (no display_flight tool: the page gives none).
 */

const dynamicAgent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  // ADDED: the page's "Agent setup" prose, as an instruction
  instruction:
    "Be helpful and fun! Call generate_a2ui for any answer that needs a dashboard, a card layout, or a chart.",
});

const fixedAgent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: "Be helpful and fun!",
});

// ADDED: HARNESS evidence only, NOT from the docs. ADKJSAgent gives Gemini the runtime's injected
// render_a2ui tool but keeps the run's context entries (the A2UI usage guide + component schema the
// tool's description points to) in session state (`_ag_ui_context`), not in the prompt. This copy
// of `a2ui_dynamic` appends them to its instruction. Used only with `?agent=a2ui_dynamic_ctx`.
const dynamicContextAgent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: (ctx) => {
    const entries = (ctx.state.get("_ag_ui_context") ?? []) as { description?: string; value?: string }[];
    return [
      "Be helpful and fun! Call generate_a2ui for any answer that needs a dashboard, a card layout, or a chart.",
      ...entries.map((e) => `${e.description ?? ""}\n${e.value ?? ""}`),
    ].join("\n\n");
  },
});

export const agents = {
  a2ui_dynamic_ctx: new ADKJSAgent({ // ADDED: HARNESS evidence only (see above)
    appName: "demo_app",
    agent: dynamicContextAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
  a2ui_dynamic: new ADKJSAgent({ // ADDED: no ADK JS agent on the Dynamic Schema page
    appName: "demo_app",
    agent: dynamicAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
  "a2ui-fixed-schema": new ADKJSAgent({ // ADDED: the Fixed Schema page's runtime names this id but never defines `agent`
    appName: "demo_app",
    agent: fixedAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
};

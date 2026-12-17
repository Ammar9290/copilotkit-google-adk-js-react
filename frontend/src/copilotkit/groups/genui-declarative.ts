import "server-only";

import { ADKJSAgent } from "@ag-ui/adk-js";
import { Agent, InMemorySessionService } from "@google/adk";

/**
 * HARNESS: agents for Generative UI › Declarative › Components and surfaces.
 *
 * Those pages give no ADK JS agent: they say "Your runtime needs no change ... Your agent must
 * pass the run's tools and context to its model, as in step 2" (step 2 is a BuiltInAgent over
 * TanStack AI + OpenAI). Their demos therefore run on the Quickstart's `my_agent`, unchanged.
 *
 * `my_agent_ctx` is NOT from the docs. ADDED as evidence only: ADKJSAgent gives the model the
 * runtime's `render_ui` tool but not the run's context entries (the render_ui guide / the markdown
 * writing guide). It keeps them in session state under AG_UI_CONTEXT_KEY ("_ag_ui_context"). This
 * copy of the Quickstart agent appends them to its instruction, to show what the pages leave out.
 * A demo uses it only when opened with `?agent=my_agent_ctx`.
 */

// ADDED: HARNESS evidence: the Quickstart agent + the run's context entries in its instruction
const contextAgent = new Agent({
  name: "assistant",
  model: "gemini-3.8-flash",
  instruction: (ctx) => {
    const entries = (ctx.state.get("_ag_ui_context") ?? []) as { description?: string; value?: string }[];
    return ["Be helpful and fun!", ...entries.map((e) => `${e.description ?? ""}\n${e.value ?? ""}`)].join("\n\n");
  },
});

export const agents = {
  my_agent_ctx: new ADKJSAgent({ // ADDED: HARNESS evidence only (see above)
    appName: "demo_app",
    agent: contextAgent,
    sessionService: new InMemorySessionService(),
    userId: "demo_user",
  }),
};

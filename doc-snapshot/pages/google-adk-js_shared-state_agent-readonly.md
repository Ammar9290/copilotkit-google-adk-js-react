# Agent Read-Only Context

> Publish UI values to the agent as a one-way read-only channel via useAgentContext.

> **Not available for ADK JS yet.** The code on this page comes from the showcase's `readonly-state-agent-context` demo, and ADK JS doesn't have it yet. See this page for [CopilotKit's Built-in Agent](/shared-state/agent-readonly), [LangChain (Python)](/langgraph-python/shared-state/agent-readonly), [LangChain (JavaScript)](/langgraph-typescript/shared-state/agent-readonly).

<Callout type="info" title="See this in Inspector">
  Open Inspector on localhost. Go to **Inspect**, then **Context**.
  The values you publish with `useAgentContext` appear here.

  More detail: [Inspector](/google-adk-js/inspector).
</Callout>

## What is this? [#what-is-this]

Sometimes you want the agent to *know* something about the current UI, like the logged-in user, the current page, or a recent activity log, but you don't want the agent to be able to modify it. That's what
`useAgentContext` is for: a one-way **UI → agent** channel for
read-only context.

Unlike full shared state (where the agent can call tools that mutate
the state back to the UI), `useAgentContext` values are pure inputs.
The agent sees them on every turn via the runtime's context injection,
but it has no setter and no tool to write them back.

## When should I use this? [#when-should-i-use-this]

Reach for `useAgentContext` instead of full shared state when:

- The value is **UI-owned** and has no meaning to the agent beyond
  "what the user is looking at right now".
- The agent should read but never write (user identity, feature flags,
  selected record, scroll position).
- You want the value to automatically unregister on unmount (e.g. the
  "current record" context disappears when you leave the page).

Think of it as "props for the agent".

If the agent must also write the value, use **[shared state](/google-adk-js/shared-state)**. To stream agent-written state to the UI during a run, see [State streaming](/google-adk-js/shared-state/streaming).

## How it works in code [#how-it-works-in-code]

<Callout type="warn" title="ADK JS agents must put the context in the prompt">
  Unlike the Built-in Agent, an ADK JS agent does **not** receive this context
  automatically. `@ag-ui/adk-js` stores it in ADK session state under
  `AG_UI_CONTEXT_KEY` and stops there. Nothing puts it in the prompt.

  An agent built with a plain string `instruction` therefore never sees it.
  The agent still answers, fluently and in the right shape, from nothing.
  That reads like a working integration until you check the answer against
  your own records. The instruction provider below is the step that connects
  them.
</Callout>

<Steps>
  <Step>
    ### Read CopilotKit context before each model call

    The adapter copies the AG-UI request's `context` list into ADK session
    state at `AG_UI_CONTEXT_KEY`. Read it from an instruction provider's
    `context.state`, a callback's `context.state`, or a tool's
    `context.state`.

    Each entry has `description` and `value` strings. Object and array values
    registered with `useAgentContext` arrive as JSON strings; use
    `JSON.parse(entry.value)` when you need structured data.

    An instruction provider is a function ADK calls before every model call,
    so it can put the context in the model's prompt:

    ```ts title="app/api/copilotkit/[[...slug]]/route.ts"
    import { AG_UI_CONTEXT_KEY } from "@ag-ui/adk-js";
    import { Agent, type ReadonlyContext } from "@google/adk";

    type ContextEntry = { description: string; value: string };

    function instruction(context: ReadonlyContext) {
      const entries = context.state.get<ContextEntry[]>(AG_UI_CONTEXT_KEY) ?? [];
      const lines = entries.map((entry) => `${entry.description}: ${entry.value}`);
      return [
        "Help the user using the following read-only application context.",
        ...lines,
      ].join("\n");
    }

    const agent = new Agent({
      name: "assistant",
      model: "gemini-3.8-flash",
      instruction,
    });
    ```

    Register `agent` with `ADKJSAgent`, as in the
    [quickstart](/google-adk-js/quickstart). The context never shows up in
    the UI's copy of the agent state.

    When only one tool needs the data, read the same entries from the tool's
    `context.state.get(AG_UI_CONTEXT_KEY)` instead of adding them to the
    whole prompt.

  </Step>
  <Step>
    ### Publish a value from your page

    ADK JS has no live demo on this page yet. To try the provider, publish
    one value with `useAgentContext`. A made-up name works best, because the
    model can't guess it:

    ```tsx title="app/page.tsx"
    "use client";

    import { useState } from "react";
    import { CopilotSidebar, useAgentContext } from "@copilotkit/react-core/v2";

    export default function Page() {
      const [userName, setUserName] = useState("Zephyrine Quill");

      // Sent to the agent with every run while this page is open.
      useAgentContext({ description: "The signed-in user's name", value: userName });

      return (
        <main>
          <label>
            Your name{" "}
            <input value={userName} onChange={(e) => setUserName(e.target.value)} />
          </label>
          <CopilotSidebar />
        </main>
      );
    }
    ```

  </Step>
  <Step>
    ### Check that the agent really reads it

    This is the one integration that fails quietly, so test it with that
    name. Ask "What is my name?" in a new conversation: the agent should
    answer Zephyrine Quill. Then reload the page to start another
    conversation, clear the name, and ask again: the agent should say it
    doesn't know.

    Ask each question in a fresh conversation. In the same thread, the second
    answer can repeat the name from the first even after you clear it,
    because the first answer is still in the history.

    If the first answer doesn't name Zephyrine Quill, the context isn't
    reaching the prompt. Check that the agent's `instruction` is the
    provider function, not a string.

  </Step>
</Steps>

Call `useAgentContext({ description, value })` once per value you want
to publish. Each call registers a dynamic context entry with the
runtime that is:

- Refreshed whenever `value` changes (React re-renders).
- Automatically removed when the component unmounts.
- Sent to the agent with every run. The Built-in Agent adds each entry to
  the system prompt. Python LangChain agents need `CopilotKitMiddleware`
  to add the entries, and ADK agents need an instruction provider.
  Microsoft Agent Framework, CrewAI Flows and Pydantic AI agents drop the
  entries silently unless you wire them. The setup above shows the code
  for your framework.

The `description` is important: it's a short human-readable label the
agent sees alongside the value, so it knows what to do with it. Treat
it like a parameter docstring.

Call `useAgentContext` in as many components as you like. The agent
receives every registered entry.

<Callout type="warn" title="Context values arrive as JSON strings">
  The AG-UI protocol defines a context value as a string. Therefore
  `useAgentContext` calls `JSON.stringify` on any `value` that is not already a
  string, and your agent receives the JSON text instead of the object or the
  array.

  Parse the value before you read a field from it. Use `json.loads(item["value"])`
  in Python, or `JSON.parse(item.value)` in TypeScript. If you skip the parse
  step, an index such as `colleagues[0]` returns a single character, and a shape
  check such as `isinstance(value, list)` can never pass.

  Do not stringify the value again, because that produces double encoding. A
  `value` that is already a string is sent unchanged, so no parse step is needed
  for it.
</Callout>

## Wire it to your own state [#wire-it-to-your-own-state]

`useAgentContext` doesn't care where the value comes from: local
state, a React Context, Redux, a query cache, anything. The only
requirement is that the identity of the value is stable enough for
React to avoid a render loop. In the demo we use a handful of
`useState` hooks; in a real app these would likely come from an auth
provider, a router hook, and your domain state stores.

## Treat entries as untrusted input [#treat-entries-as-untrusted-input]

Every entry is a claim your frontend made, and a user can change it. It
never proves who is making the request. Let entries inform the agent's
answer, but take facts that grant access, such as the authenticated user,
the workspace, or the tenant, from your server. If your agent builds its
prompt from entries, keep them apart from your own instructions, so text in
an entry can't override them.

## Try it [#try-it]

Ask the agent: "What is my name?" It answers with the value of `userName`. Change the name in your UI and ask again: the answer changes.

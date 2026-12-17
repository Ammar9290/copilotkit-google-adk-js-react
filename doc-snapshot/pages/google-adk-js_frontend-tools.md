# Frontend Tools

> Let your agent interact with and update your application's UI.

> **Not available for ADK JS yet.** The code on this page comes from the showcase's `frontend-tools` demo, and ADK JS doesn't have it yet. See this page for [CopilotKit's Built-in Agent](/frontend-tools), [LangChain (Python)](/langgraph-python/frontend-tools), [LangChain (JavaScript)](/langgraph-typescript/frontend-tools).

<Callout type="info" title="See this in Inspector">
  Open Inspector on localhost. Go to **Inspect**, then **Frontend Tools**.
  Your tool and its schema are listed.

  More detail: [Inspector](/google-adk-js/inspector).
</Callout>

## What is this? [#what-is-this]

A frontend tool is a function that you register in the browser. Your agent can call it, and the function runs in the user's browser. Because the handler runs in the browser, it has direct access to component state, browser APIs, and any third-party UI library the page already uses. That's how an agent can "reach into" the app: update React state, trigger animations, read `localStorage`, pop a toast, or steer the user's view.

This page covers the "agent drives the UI" shape of frontend tools. To render a component for a tool call, see [Generative UI](/google-adk-js/generative-ui). To ask the user before a tool runs, see [Human-in-the-loop](/google-adk-js/human-in-the-loop).

## When should I use this? [#when-should-i-use-this]

Use frontend tools when your agent needs to:

- Read or modify React component state
- Access browser APIs like `localStorage`, `sessionStorage`, or cookies
- Trigger UI updates, animations, or transitions
- Show alerts, toasts, or notifications
- Interact with third-party frontend libraries

## How it works in code [#how-it-works-in-code]

<Steps>
  <Step>
    ### Keep your agent as it is

    `@ag-ui/adk-js` hands every tool your UI registers to the ADK agent. On each
    run it adds an `AGUIClientToolset` to the root agent's tools, so the model
    sees `useFrontendTool` tools next to your own. When the model calls one,
    the run pauses, the browser runs the handler, and the result goes back to
    ADK as the tool's response.

    To give frontend tools to a sub-agent instead of the root agent, put
    `new AGUIClientToolset()` in that sub-agent's `tools`.

  </Step>
  <Step>
    ### Tell the model when to call it

    The tool arrives on every run, but a model with no instruction about it
    answers in prose and never calls it. Name the tool in the agent's
    `instruction` and say what it is for:

    ```ts title="app/api/copilotkit/[[...slug]]/route.ts"
    import { Agent } from "@google/adk";

    const agent = new Agent({
      name: "assistant",
      model: "gemini-3.8-flash",
      instruction:
        "You are a helpful assistant. When the user asks to change the " +
        "background, call change_background with a CSS background value.",
    });
    ```

  </Step>
  <Step>
    ### Register the tool in the browser

    ADK JS has no live demo on these pages yet, so the demo code below does
    not show for it. This is the `change_background` tool to start from:

    ```tsx title="app/page.tsx"
    "use client";

    import { z } from "zod";
    import { useFrontendTool } from "@copilotkit/react-core/v2";

    export function BackgroundTool() {
      useFrontendTool({
        name: "change_background",
        description: "Change the page background.",
        parameters: z.object({
          background: z.string().describe("A CSS background value, such as a gradient."),
        }),
        handler: async ({ background }) => {
          document.body.style.background = background;
          return { status: "success" };
        },
      });
      return null;
    }
    ```

    Render `<BackgroundTool />` anywhere inside your `CopilotKit` provider.

  </Step>
</Steps>

Register a frontend tool with `useFrontendTool`. Give it a name, a Zod schema for parameters, and a handler. The agent can then call it like any other tool and your frontend runs it in the browser.

The handler receives the parsed, type-safe parameters and can do anything
the browser can: update state, call an API, touch the DOM. Its return value
is sent back to the agent as the tool result so the model can reason about
what happened.

Ask the agent to change the background to a blue gradient. The page background changes, and the agent gets `{ status: "success" }` as the tool result.

## Registering a list of tools [#registering-a-list-of-tools]

`useFrontendTool` registers one tool per call, so it cannot be called in a loop
over a list whose length changes between renders. When the set of tools comes
from state, from props, or from a backend response, use
[`useFrontendTools`](/reference/hooks/useFrontendTools) instead. It takes an
array and runs a single effect over it, so the array can be empty on one render
and hold twenty entries on the next.

```tsx
useFrontendTools(
  reports.map((report) => ({
    name: `open_${report.id}`,
    description: `Open the ${report.title} report`,
    handler: async () => navigate(`/reports/${report.id}`),
  })),
  [navigate],
);
```

On each render:

- A tool that leaves the array is unregistered.
- A tool that joins the array is registered.
- A re-render that produces an equal list does not re-register anything.

A description built from your data stays current on its own. The second argument
is for values a handler closes over, such as `navigate` above.

<IntegrationGrid path="frontend-tools" />

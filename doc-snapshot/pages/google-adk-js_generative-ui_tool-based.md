# Components as Tools

> Let your agent render rich React components directly in the chat by calling them as tools.

> **Not available for ADK JS yet.** The code on this page comes from the showcase's `gen-ui-tool-based` demo, and ADK JS doesn't have it yet. See this page for [CopilotKit's Built-in Agent](/generative-ui/tool-based), [LangChain (Python)](/langgraph-python/generative-ui/tool-based), [LangChain (JavaScript)](/langgraph-typescript/generative-ui/tool-based).

## What is this? [#what-is-this]

Tool-based Generative UI is the simplest form of Generative UI: you register
a React component with `useComponent`, and CopilotKit exposes it to the
agent as a tool. When the agent calls the tool, CopilotKit renders your
component inline in the chat, passing the tool's arguments straight through
as typed props.

Unlike [tool rendering](/google-adk-js/generative-ui/tool-rendering), which wraps a
real backend tool in a custom UI, tool-based GenUI is the component. There
is no handler, no user interaction, no server-side execution. The agent
decides when to show it, populates the data, and CopilotKit renders it.

## When should I use this? [#when-should-i-use-this]

Use `useComponent` when you want to:

- Display rich UI (cards, charts, tables, dashboards) inline in the chat
- Show structured data the agent has derived from its reasoning
- Render previews, status indicators, or visual summaries
- Let the agent present information beyond plain text

For components that need user interaction, see
[Human-in-the-loop](/google-adk-js/human-in-the-loop). For operational transparency
around a real backend tool, see [Tool rendering](/google-adk-js/generative-ui/tool-rendering).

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

The built-in agent needs no backend step. Import the hook and Zod in the
component that registers the tool:

```tsx
import { useComponent } from "@copilotkit/react-core/v2";
import { z } from "zod";
```

`useComponent` takes a name, a Zod schema for its props, and the component
to render. The hook registers it as a frontend tool, so the agent can call
it. The schema becomes the tool's parameters, which tell the model which
arguments to send.

<Callout type="warn">
  `parameters` is optional, but leaving it out advertises the tool with an
  empty parameter schema (`{ "type": "object", "properties": {} }`). The model
  then has nothing to fill in, so it calls the tool with no arguments and your
  component renders with no props. Pass a schema for any component that needs
  data.
</Callout>

Define the props of your component as a Zod schema:

```tsx title="bar-chart.tsx"
import { z } from "zod";

export const barChartPropsSchema = z.object({
  title: z.string().describe("Chart title"),
  description: z.string().describe("Brief description or subtitle"),
  data: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
    }),
  ),
});
```

Pass the schema and your component to `useComponent`:

`BarChart` is your own React component. It reads only its props and can
stream in as the agent fills the payload. The demo builds it with
[Recharts](https://recharts.org). It does not know anything about CopilotKit.

<Callout type="info">
  The `name` you pass to `useComponent` is what the agent sees as the tool
  name. Make it a verb like `render_bar_chart` or `show_weather` so the LLM
  reliably picks it when the user asks for that visualization.
</Callout>

To check it, ask the agent for a bar chart of quarterly sales. The bar chart
renders inline in the chat with the data from the agent.

## Rendering in a headless chat [#rendering-in-a-headless-chat]

CopilotKit's built-in chat components render registered components for you. A
headless or custom chat renders the message list itself, so no tool call
renders unless you render it. The component is registered and the agent
calls it, but the chat stays empty.

Render the tool calls on each assistant message with
`CopilotChatToolCallsView`:

```tsx
import { CopilotChatToolCallsView } from "@copilotkit/react-core/v2";

<CopilotChatToolCallsView message={assistantMessage} messages={allMessages} />;
```

It looks up the sibling `tool`-role message for each tool call and hands both
to the registered renderer. For finer placement, call `useRenderToolCall()` and
render each tool call yourself. See
[Headless UI](/google-adk-js/custom-look-and-feel/headless-ui).

<IntegrationGrid path="generative-ui/tool-based" />

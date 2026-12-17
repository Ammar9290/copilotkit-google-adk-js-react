# State Rendering

> Render your agent's state with custom UI components in real-time.

> **Not available for ADK JS yet.** The code on this page comes from the showcase's `shared-state-streaming` demo, and ADK JS doesn't have it yet. See this page for [CopilotKit's Built-in Agent](/generative-ui/state-rendering), [LangChain (Python)](/langgraph-python/generative-ui/state-rendering), [LangChain (JavaScript)](/langgraph-typescript/generative-ui/state-rendering).

## What is this? [#what-is-this]

State rendering lets you build UI that reflects your agent's state in real-time. As your agent progresses through nodes and emits state updates, your frontend renders those changes, showing progress, drafts, or intermediate results.

## When should I use this? [#when-should-i-use-this]

Use state rendering when you want to:

- Show real-time progress (e.g. "Researching... 2/5 complete")
- Display drafts that update as the agent works
- Build dashboards that reflect agent state
- Render structured output outside of the chat

## How it works in code [#how-it-works-in-code]

<Steps>
  <Step>
    ### Write state from a tool

    The agent's shared state is its ADK session state. A tool writes to it
    with `context.state.set(...)`, and `@ag-ui/adk-js` streams each write to
    the UI as a state update:

    ```ts title="app/api/copilotkit/[[...slug]]/route.ts"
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
    ```

  </Step>
  <Step>
    ### Read the UI's state in the instruction

    State the UI writes arrives in the same session state. An ADK
    instruction can insert a state value with `{key}`; `{key?}` leaves it
    empty when the key isn't set yet:

    ```ts title="app/api/copilotkit/[[...slug]]/route.ts"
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
    ```

    Register `agent` with `ADKJSAgent`, as in the
    [quickstart](/google-adk-js/quickstart).

  </Step>
  <Step>
    ### Read and write the state in your UI

    ADK JS has no live demo on these pages yet, so the demo code below does
    not show for it. This component shows the agent's notes and writes the
    user's preferences:

    ```tsx title="app/notes-panel.tsx"
    "use client";

    import { useAgent } from "@copilotkit/react-core/v2";

    export function NotesPanel() {
      const { agent } = useAgent();
      const notes = (agent.state?.notes as string[] | undefined) ?? [];

      return (
        <div>
          <button
            onClick={() =>
              agent.setState({ ...agent.state, preferences: { tone: "playful" } })
            }
          >
            Make it playful
          </button>
          <ul>
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      );
    }
    ```

    Spread `agent.state` when you write. The adapter treats the state the UI
    sends as the full state, so a key you leave out is removed from the ADK
    session.

  </Step>
</Steps>

1. On the backend, write the value to a key in the
   [agent state](/google-adk-js/shared-state). To stream a tool argument into a state key
   token by token, see [State Streaming](/google-adk-js/shared-state/streaming).
2. On the frontend, import `useAgent` from `@copilotkit/react-core/v2`:

   ```tsx
   import { useAgent, UseAgentUpdate } from "@copilotkit/react-core/v2";
   ```

3. Subscribe to the agent state. Each time the state changes, your component
   renders again with the latest value:

4. Read the key from `agent.state` and render it:

   ```tsx
   const document = (agent.state as { document?: string }).document ?? "";
   ```

To check it, ask the agent to write a short poem. Your component renders the
poem each time the agent updates `document` in its state.

To render the state inside the chat instead, pass a `children` function to
the chat's `messageView` slot and add your UI next to the messages. For
example, to list the searches an agent keeps in a `searches` key:

```tsx
<CopilotChat
  agentId="sample_agent"
  messageView={{
    children: ({ messageElements, interruptElement }) => (
      <div>
        {messageElements}
        {state.searches?.map((search, index) => (
          <div key={index}>{search.done ? "✅" : "❌"} {search.query}</div>
        ))}
        {interruptElement}
      </div>
    ),
  }}
/>
```

Here `state` is `agent.state` from `useAgent`.

<Callout type="info">
  **Free course:** See this pattern built end-to-end in [Build Interactive Agents with Generative UI](https://www.deeplearning.ai/short-courses/build-interactive-agents-with-generative-ui/). This free DeepLearning.AI short course is taught by CopilotKit's CEO. It covers the full Generative UI spectrum (Controlled, Declarative, and Open-Ended).
</Callout>

<IntegrationGrid
  path="generative-ui/state-rendering"
  exclude={["agno", "agent-spec"]}
/>

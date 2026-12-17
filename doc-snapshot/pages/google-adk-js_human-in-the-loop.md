# HITL Overview

> Allow your agent and users to collaborate on complex tasks.

> **Not available for ADK JS yet.** The code on this page comes from the showcase's `hitl-in-chat` demo, and ADK JS doesn't have it yet. See this page for [CopilotKit's Built-in Agent](/human-in-the-loop), [LangChain (Python)](/langgraph-python/human-in-the-loop), [LangChain (JavaScript)](/langgraph-typescript/human-in-the-loop).

<Callout type="info" title="See this in Inspector">
  Open Inspector on localhost. Go to **Inspect**, then **Frontend Tools**.
  Your tool and its schema are listed.

  More detail: [Inspector](/google-adk-js/inspector).
</Callout>

## What is this? [#what-is-this]

Human-in-the-loop (HITL) lets an agent pause mid-run to collect input,
confirmation, or a choice from the user, then resume with that answer
folded back into its reasoning. It's what turns an autonomous workflow
into a collaborative one: the agent keeps its context, the user keeps
the steering wheel.

<video
  src="https://cdn.copilotkit.ai/docs/copilotkit/images/coagents/human-in-the-loop-example.mp4"
  className="rounded-lg shadow-xl"
  loop
  playsInline
  controls
  autoPlay
  muted
/>

## When should I use this? [#when-should-i-use-this]

Use HITL when you need:

- **Quality control**: a human gate at high-stakes decision points.
- **Missing input**: the agent needs a value only the user knows, such as a meeting time.
- **Risky actions**: the agent must get a yes before it sends, pays, or deletes.
- **Expert input**: the user supplies domain knowledge the model lacks.

## Two patterns for HITL in CopilotKit [#two-patterns-for-hitl-in-copilotkit]

CopilotKit ships two complementary ways to pause an agent turn and ask
the human something. They look similar from the outside (the chat
pauses, a custom component appears, the user answers, the run resumes)
but they're wired differently on the backend, and each has its own niche.

| Pattern | Who decides to pause? | Backend surface |
| --- | --- | --- |
| `useHumanInTheLoop` | The **LLM**, by calling a registered client-side tool | A frontend-only tool description (Zod schema + `render`) |
| `useInterrupt` | Your **agent code**, at a step that must stop for a person | An interrupt your agent emits, for example LangGraph `interrupt()` or Mastra `suspend()` |

**Pick `useHumanInTheLoop`** when the pause is an _agent-initiated_
decision (the model chose to ask the user) and you want the picker UI
inlined into the normal tool-call flow.

**Pick `useInterrupt`** when the pause is a checkpoint in your agent code:
the code path always requires a human answer, and the server-side contract is
an interrupt. On the Built-in Agent, interrupts are temporarily unavailable, so
use `useHumanInTheLoop` there.

ADK JS supports both patterns. A `useHumanInTheLoop` tool is a frontend
tool, so it reaches your agent with no backend change. For `useInterrupt`,
the agent pauses itself: ADK's `requestInputTool` asks the user for a value,
and a tool with `requireConfirmation` asks for approval before it runs.
`@ag-ui/adk-js` reports both as AG-UI interrupts and resumes ADK with the
answer. ADK JS has no live demo on these pages yet, so the steps below carry
the code.

<Steps>
  <Step>
    ### Let the model ask the user (`useHumanInTheLoop`)

    Register the tool in the browser. CopilotKit renders it when the model
    calls it, and `respond` sends the user's answer back as the tool result.
    Once the call completes, `result` holds that answer, so the card can say
    whether the user picked a time or cancelled:

    ```tsx title="app/page.tsx"
    "use client";

    import { z } from "zod";
    import { useHumanInTheLoop } from "@copilotkit/react-core/v2";

    // `result` is what `respond` sent, as a JSON string. If the run stopped
    // before the user answered, it can be an error message instead.
    function chosenLabel(result: string): string | undefined {
      try {
        return JSON.parse(result).chosen_label;
      } catch {
        return undefined;
      }
    }

    export function BookCallTool() {
      useHumanInTheLoop({
        name: "book_call",
        description: "Ask the user to pick a time for a call.",
        parameters: z.object({
          topic: z.string().describe("What the call is about"),
        }),
        render: ({ args, status, result, respond }) => {
          if (status === "complete") {
            const label = chosenLabel(result);
            return <p>{label ? `Call booked for ${label}.` : "No call booked."}</p>;
          }
          return (
            <div>
              <p>Pick a time for {args.topic ?? "the call"}:</p>
              <button onClick={() => respond?.({ chosen_label: "Tue 3 PM" })}>Tue 3 PM</button>
              <button onClick={() => respond?.({ cancelled: true })}>None of these work</button>
            </div>
          );
        },
      });
      return null;
    }
    ```

    Render `<BookCallTool />` inside your `CopilotKit` provider, and name
    `book_call` in the agent's `instruction` so the model knows when to use it.

  </Step>
  <Step>
    ### Pause the run in your agent (`useInterrupt`)

    Give the agent ADK's `requestInputTool`. When the model calls it
    (`adk_request_input`), the run stops and the client receives an
    interrupt with reason `input_required`. Its `message` is the question the
    model wrote:

    ```ts title="app/api/copilotkit/[[...slug]]/route.ts"
    import { Agent, requestInputTool } from "@google/adk";

    const agent = new Agent({
      name: "scheduler",
      model: "gemini-3.8-flash",
      instruction: `You schedule meetings.
    When the user asks to book a meeting without an exact time, call
    adk_request_input once. Its message must name the meeting topic and ask the
    user to pick a time. After the user answers, confirm the chosen_label. If the
    answer says cancelled, say the meeting was not booked.`,
      tools: [requestInputTool],
    });
    ```

  </Step>
  <Step>
    ### Handle the interrupt in your frontend

    `resolve(payload)` resumes the run. The adapter returns the payload to ADK
    as the tool's response and also adds it to the conversation, so the model
    reads the answer. `cancel()` answers `{ cancelled: true }`.

    ```tsx title="app/page.tsx"
    "use client";

    import { useInterrupt } from "@copilotkit/react-core/v2";

    const SLOTS = [
      { iso: "2026-12-08T15:00:00Z", label: "Tue 3 PM" },
      { iso: "2026-12-09T10:00:00Z", label: "Wed 10 AM" },
    ];

    export function MeetingPicker() {
      useInterrupt({
        render: ({ interrupt, resolve, cancel }) => (
          <div>
            <p>{interrupt?.message}</p>
            {SLOTS.map((slot) => (
              <button
                key={slot.iso}
                onClick={() => resolve({ chosen_time: slot.iso, chosen_label: slot.label })}
              >
                {slot.label}
              </button>
            ))}
            <button onClick={() => cancel()}>Cancel</button>
          </div>
        ),
      });
      return null;
    }
    ```

    The element renders in `<CopilotChat>` (or `CopilotSidebar`) while the run
    waits. When your app already selects an agent in its `CopilotKit`
    provider, `useInterrupt` uses that agent. Pass `agentId` only to target a
    different one.

  </Step>
  <Step>
    ### Ask before a tool runs

    Set `requireConfirmation: true` on a `FunctionTool`, and ADK pauses before
    every call to it. The interrupt has reason `confirmation`, and
    `metadata.toolName` names the tool. Its `message` is ADK's own text for
    developers, so build the prompt from the tool name instead:

    ```ts title="app/api/copilotkit/[[...slug]]/route.ts"
    import { Agent, FunctionTool } from "@google/adk";
    import { z } from "zod";

    const deleteFile = new FunctionTool({
      name: "delete_file",
      description: "Delete a file from the workspace.",
      parameters: z.object({ path: z.string() }),
      requireConfirmation: true,
      execute: ({ path }) => ({ deleted: path }),
    });

    const agent = new Agent({
      name: "file_manager",
      model: "gemini-3.8-flash",
      instruction:
        "You manage files. Use delete_file when the user asks to delete one. " +
        "If the call is rejected, tell the user the file was kept.",
      tools: [deleteFile],
    });
    ```

    Answer with `{ approved: true }` to run the tool, or `{ approved: false }`
    to reject the call. ADK then gives the model an error result instead of
    running the tool:

    ```tsx title="app/page.tsx"
    "use client";

    import { useInterrupt } from "@copilotkit/react-core/v2";

    export function ToolApproval() {
      useInterrupt({
        render: ({ interrupt, resolve }) => (
          <div>
            <p>Allow {String(interrupt?.metadata?.toolName ?? "this tool")} to run?</p>
            <button onClick={() => resolve({ approved: true })}>Approve</button>
            <button onClick={() => resolve({ approved: false })}>Reject</button>
          </div>
        ),
      });
      return null;
    }
    ```

    Use one `useInterrupt` per agent. When an agent raises both kinds, branch
    on `interrupt?.reason` (`input_required` or `confirmation`) inside a
    single `render`.

  </Step>
</Steps>

## Pattern 1: `useHumanInTheLoop` (tool-based) [#pattern-1-usehumanintheloop-tool-based]

Register a HITL tool in your React app with `useHumanInTheLoop`.
When the LLM calls that tool, CopilotKit routes the call through your
`render` function, which shows a custom component and calls `respond`
with the user's answer. The agent sees the answer as the tool result and
continues from there.

The sample imports `TimePickerCard` from its own file. The card renders the
slots and calls `onSubmit` with the user's choice. These are its props:

Each slot button calls `onSubmit({ chosen_time: s.iso, chosen_label: s.label })`.
The "None of these work" button calls `onSubmit({ cancelled: true })`. The full
file is in the Code view of the demo at the top of this page.

The picker UI is fed a static list of candidate slots. This is just
data the demo page owns, so you can swap in real availability, a
calendar API, or anything else:

## Pattern 2: `useInterrupt` (agent-paused) [#pattern-2-useinterrupt-agent-paused]

With an interrupt, your agent code enforces the pause, for example with
LangGraph's `interrupt()`:

1. A node calls `interrupt({...})`, and the run stops.
2. The client receives the payload and renders your UI.
3. The user answers, and the run resumes with the answer.

CopilotKit's `useInterrupt` hook is the render contract.

See the [`useInterrupt` deep dive](/google-adk-js/human-in-the-loop/useInterrupt) for
the full walkthrough, including the backend tool and render-prop wiring.

## Going headless [#going-headless]

Both patterns above ship with a `render` prop. CopilotKit handles the
"when to show the picker" logic for you. If you want to drive
interrupt resolution from a custom UI that lives anywhere in the tree
(not necessarily inside a chat), see the
[headless interrupts guide](/google-adk-js/human-in-the-loop/headless). It shows
how to compose `useAgent`, `agent.subscribe`, and `copilotkit.runAgent`
to build your own `useInterrupt` equivalent.

<IntegrationGrid path="human-in-the-loop" />

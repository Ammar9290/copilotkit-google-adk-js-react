# Pausing the Agent for Input

> Pause an agent run mid-tool, hand control to a custom React component, and resume with the user's answer.

> **Not available for ADK JS yet.** The code on this page comes from the showcase's `gen-ui-interrupt` demo, and ADK JS doesn't have it yet. See this page for [CopilotKit's Built-in Agent](/human-in-the-loop/useInterrupt), [LangChain (Python)](/langgraph-python/human-in-the-loop/useInterrupt), [LangChain (JavaScript)](/langgraph-typescript/human-in-the-loop/useInterrupt).

## What is this? [#what-is-this]

Some agent steps need a person's answer before the run can continue, such as
approving a payment or picking a meeting time. `useInterrupt` pauses the run,
shows your React component, and resumes the run with the answer. How the pause
works depends on your agent framework.

This framework ships a first-class interrupt primitive that lets running
work suspend itself and hand control to the client: `interrupt()` in
[LangGraph](https://docs.langchain.com/oss/python/langgraph/interrupts),
[interrupts in AWS Strands](https://strandsagents.com/docs/user-guide/concepts/interrupts/),
a tool that returns `suspend()` in Mastra, or a `@human_feedback` step in a
CrewAI Flow.
The run is frozen server-side until the client resolves the interrupt with a
payload. Then the run resumes, and the agent receives that payload as the
answer.

CopilotKit's `useInterrupt` is the frontend half of that contract: it
subscribes to the paused run, renders whatever component you give it,
and calls the agent back with the user's answer.

## When should I use this? [#when-should-i-use-this]

Reach for `useInterrupt` when the pause is a **checkpoint in your
agent code** where the code path _must_ stop and wait for a human,
not an LLM-initiated tool call. Typical cases:

- A sensitive action (payments, irreversible writes) must be approved
- A required piece of state isn't known and can only be collected from the user
- The agent explicitly reaches an approval node in a longer workflow
- You want the server-side contract to be an interrupt that resumes with a payload

For LLM-initiated pauses where the model decides on the fly to ask
the user, prefer [`useHumanInTheLoop`](../human-in-the-loop).

## The backend: pause the run in your agent [#the-backend-pause-the-run-in-your-agent]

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

In the tool or step that needs the user's answer, call your framework's
interrupt primitive with the data your UI needs: `interrupt()` in LangGraph,
`suspend()` in Mastra, or a `@human_feedback` step in a CrewAI Flow. The
example agent does this in its `schedule_meeting` tool:

The run stops here until the client resolves the interrupt. The resolve
payload comes back to the agent as the answer: the return value of
`interrupt()` in LangGraph, `resumeData` in Mastra, or the
`HumanFeedbackResult` that the next step of a CrewAI Flow receives. The
example turns that value into a string for the model.

Two things to note:

- The payload (`{"topic": topic, "attendee": attendee}`) is what the
  frontend reads off the interrupt. Keep it a plain, serializable object.
  It's the "pause-time context" the UI needs to render.
- The return-side contract (`{chosen_label, chosen_time}` or
  `{cancelled: true}`) is entirely yours. The client can send anything
  as the resolve payload; the tool is the one that gives it meaning.

## The frontend: `useInterrupt` render prop [#the-frontend-useinterrupt-render-prop]

On the client you register a `useInterrupt` hook per agent. When the
paused run arrives, `render` receives both the raw `event` and the
`interrupt` itself, and `resolve(...)` is how you resume the run. Your agent
framework decides where the payload sits:

- Custom-event interrupt (`on_interrupt`): `event.value`.
- Standard AG-UI interrupt: `interrupt.metadata`, or a JSON string in
  `interrupt.message`.

Whatever you pass to `resolve` is sent back to the agent as the answer to
the matching interrupt, for example the return value of `interrupt(...)` in
LangGraph.

Ask the agent to book a call. The time picker appears in the chat. Pick a
slot, and the agent confirms the booked time.

### Key props [#key-props]

- **`agentId`**: must match a runtime-registered agent. If omitted, the
  hook uses the agent of the surrounding chat configuration, then the
  `agentId` set on `CopilotKitProvider`, then `"default"`. A mismatch
  means the interrupt never fires.
- **`render`**: receives `{ event, interrupt, resolve }`.
- **`renderInChat`**: when `true` (as above), the picker appears inline
  in the chat transcript, between the paused assistant turn and the
  still-pending continuation. To show it outside the chat, see
  [Headless interrupts](./headless).

## Multiple interrupts? Add a type and gate with `enabled` [#multiple-interrupts-add-a-type-and-gate-with-enabled]

If your agent issues more than one kind of interrupt (e.g. `"ask"` vs
`"approval"`), tag each with a `type` field on the payload and install
one `useInterrupt` per shape, each gated by an `enabled` predicate:

```tsx
// The LangGraph adapter sends `event.value` as a JSON string.
const readValue = (value: unknown) =>
  typeof value === "string" ? JSON.parse(value) : value;

useInterrupt({
  agentId: "gen-ui-interrupt",
  enabled: (event) => readValue(event.value).type === "ask",
  render: ({ event, resolve }) => (
    <AskCard question={readValue(event.value).content} onAnswer={resolve} />
  ),
});

useInterrupt({
  agentId: "gen-ui-interrupt",
  enabled: (event) => readValue(event.value).type === "approval",
  render: ({ event, resolve }) => (
    <ApproveCard content={readValue(event.value).content} onAnswer={resolve} />
  ),
});
```

## Preprocess with `handler` [#preprocess-with-handler]

For cases where the interrupt can sometimes be resolved _without_ user
input (e.g. the current user already has permission), pass a `handler`
that runs before `render`. The handler can call `resolve(...)` itself
to resume the agent early. The interrupt card unmounts when the resume
run starts. Or return a value that `render` receives as `result`:

```tsx
useInterrupt({
  agentId: "gen-ui-interrupt",
  handler: async ({ event, resolve }) => {
    const value =
      typeof event.value === "string" ? JSON.parse(event.value) : event.value;
    const dept = await lookupUserDepartment();
    if (value.accessDepartment === dept || dept === "admin") {
      resolve({ code: "AUTH_BY_DEPARTMENT" });
      return; // agent will resume; card unmounts when the run starts
    }
    return { dept };
  },
  render: ({ result, event, resolve }) => (
    <RequestAccessCard
      dept={result?.dept}
      onRequest={() => resolve({ code: "REQUEST_AUTH" })}
      onCancel={() => resolve({ code: "CANCEL" })}
    />
  ),
});
```

## AG-UI standard interrupt flow vs. custom-event flow [#ag-ui-standard-interrupt-flow-vs-custom-event-flow]

This section is a reference for developers who write `render` code for their
own agent. The [`useInterrupt` reference](/reference/hooks/useInterrupt) lists
every option. `useInterrupt` handles two kinds of interrupt, and your agent
framework decides which kind it sends.

### Standard flow (`RUN_FINISHED` with `outcome.type === "interrupt"`) [#standard-flow-run_finished-with-outcometype--interrupt]

When the agent backend conforms to the AG-UI protocol, it signals an interrupt
by emitting a `RUN_FINISHED` event whose outcome carries the interrupts array:

```
outcome.type === "interrupt"
outcome.interrupts  // Interrupt[]
```

The hook detects this on `onRunFinishedEvent` and exposes the interrupts on the
render props **after** `onRunFinalized` fires. Your `render` function receives:

- **`interrupt`**: the primary `Interrupt` (`interrupts[0]`), with shape
  `{ id, reason, message?, toolCallId?, responseSchema?, expiresAt?, metadata? }`.
- **`interrupts`**: the full open set (usually one, but multi-interrupt is
  supported, as described below).
- **`resolve(payload?, interruptId?)`**: records `{ status: "resolved", payload }`
  for the targeted interrupt (defaults to the primary). The agent run resumes
  once every open interrupt has a response.
- **`cancel(interruptId?)`**: records `{ status: "cancelled" }` for the
  targeted interrupt. Same accumulate-then-submit logic applies.

Each resume entry carries the interrupt `id`, the status, and your payload.
`resolve` and `cancel` send no `metadata`.

### Custom-event flow (`on_interrupt`) [#custom-event-flow-on_interrupt]

Agents that emit a custom `on_interrupt` event use this flow. The LangGraph
adapter emits this event by default. The hook detects this on `onCustomEvent` and sets
`interrupt` to `null` and `interrupts` to `[]`. The payload is in
`event.value`. Calling `resolve(payload)` resumes via `forwardedProps.command`
(the custom-event resume mechanism). `cancel()` dismisses the interrupt without
resuming. The agent never receives a response.

### Priority [#priority]

If both signals appear on the same run, the standard flow wins.

### Approve / Cancel example [#approve--cancel-example]

```tsx
function ApprovalInterrupt() {
  useInterrupt({
    render: ({ interrupt, resolve, cancel }) => (
      <div className="p-3 border rounded">
        <p>{interrupt?.message ?? "Approve this action?"}</p>
        <div className="mt-2 flex gap-2">
          <button onClick={() => resolve({ approved: true })}>Approve</button>
          <button onClick={() => cancel()}>Cancel</button>
        </div>
      </div>
    ),
  });
  return null;
}
```

`resolve({ approved: true })` records a resolved entry and submits the `resume`
array to the agent. `cancel()` records a cancelled entry and does the same.
Both return the `RunAgentResult` once the run restarts.

### Multi-interrupt behavior [#multi-interrupt-behavior]

Some agents issue more than one interrupt in a single run (e.g. two independent
approvals). Each interrupt has its own `id`. Address them individually:

```tsx
useInterrupt({
  render: ({ interrupts, resolve, cancel }) => (
    <ul>
      {interrupts.map((i) => (
        <li key={i.id}>
          {i.message}
          <button onClick={() => resolve({ ok: true }, i.id)}>Approve</button>
          <button onClick={() => cancel(i.id)}>Cancel</button>
        </li>
      ))}
    </ul>
  ),
});
```

The agent run only resumes once **every** open interrupt has been addressed.
Calling `resolve` or `cancel` with a specific `interruptId` marks that interrupt
done; the hook auto-submits the accumulated responses when the last one is
addressed. If you omit `interruptId`, the primary interrupt (`interrupts[0]`)
is targeted.

### `responseSchema`: surface only, no client-side validation [#responseschema-surface-only-no-client-side-validation]

The `Interrupt` type exposes a `responseSchema` field (a JSON Schema object)
that the agent can use to describe the expected payload shape. `useInterrupt`
surfaces this field on `interrupt.responseSchema` for your UI to read
(e.g. to drive a form), but it does **not** validate `resolve` payloads against
it. Validation is the agent's responsibility on resume.

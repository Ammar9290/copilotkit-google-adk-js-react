# Findings: CopilotKit docs, Google ADK (JavaScript) + React

Open doc defects for https://docs.copilotkit.ai/google-adk-js (React / Next.js; the ADK JS agent runs inside the Next.js Copilot Runtime through `@ag-ui/adk-js` `ADKJSAgent`), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/a2ui-renderer` 1.93.0, `@ag-ui/adk-js` 0.0.1, `@ag-ui/client` 1.0.5, `@google/adk` 2.6.0, `next` 16.4.6, `react` 19.3.1 · model `gemini-3.8-flash` as the docs write it · Node 24.19, npm 11 · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-12-17).

## Dev blockers (seen with `npm run dev` and normal use of the page)

### [CopilotChat](https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat)
**#1 The page gives no code for ADK JS.**
- **Doc:** "Not available for ADK JS yet. The code on this page comes from the showcase's `agentic-chat` demo, and ADK JS doesn't have it yet." The "Code example" section is empty (live page checked); only the two import lines are given.
- **Result:** nothing to build from the page. A harness-written `<CopilotChat />` (`ADDED:`) does chat with the Quickstart agent.

### [CopilotSidebar](https://docs.copilotkit.ai/google-adk-js/prebuilt-components/sidebar)
**#2 The page gives no code for ADK JS.**
- **Doc:** "Not available for ADK JS yet" banner; "The example below opens the sidebar by default and targets a named agent:" is followed by no example. Only imports are given.
- **Result:** nothing to build from the page; a harness-written `<CopilotSidebar defaultOpen />` (`ADDED:`) works.

### [CopilotPopup](https://docs.copilotkit.ai/google-adk-js/prebuilt-components/popup)
**#3 The page gives no code for ADK JS.**
- **Doc:** "Not available for ADK JS yet" banner; "The example below opens the popup by default and customizes the input placeholder via `labels`:" is followed by no example.
- **Result:** nothing to build from the page; a harness-written popup (`ADDED:`) works.

### [Headless UI](https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/headless-ui)
**#4 The page shows no code at all for ADK JS.**
- **Doc:** every sample is the "Not available for ADK JS yet" banner (live page checked: zero code blocks).
- **Result:** a headless chat can only be written by guesswork; the harness route is all `ADDED:` code.

### [Reasoning Messages](https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/reasoning-messages)
**#5 No reasoning card appears with the ADK JS agent.**
- **Doc:** "Connect your agent to CopilotKit. You do not need extra props or configuration"; the only fix offered is OpenAI's `reasoning: { effort: "high", summary: "auto" }`.
- **Result:** with the Quickstart agent the reply arrives but no Thinking / "Thought for" header ever appears (probe 2/2).
- **Confirmed by harness:** an `ADDED:` agent with `generateContentConfig: { thinkingConfig: { includeThoughts: true } }` makes the page's custom header show "Thought for N seconds". The Gemini setting is never named.

### [Voice](https://docs.copilotkit.ai/google-adk-js/voice)
**#6 The page shows no code for ADK JS.**
- **Doc:** "Not available for ADK JS yet" banner in place of every sample (live page checked).
- **Result:** nothing to build from the page; the harness route and transcription runtime (`/api/copilotkit-voice`) are all `ADDED:` code, and they work.

### [Reasoning](https://docs.copilotkit.ai/google-adk-js/generative-ui/reasoning)
**#7 The code tabs are empty and the ADK JS agent sends no reasoning.**
- **Doc:** the `page.tsx` and `reasoning-block.tsx` tabs are empty; the default sample is the "Not available" banner.
- **Result:** no reasoning block on the Quickstart agent (probe 2/2).
- **Confirmed by harness:** an `ADDED:` `ReasoningBlock` renders on the `includeThoughts` agent from #5.

### [Components as Tools](https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-based)
**#8 The `useComponent` call and the component it registers are never shown.**
- **Doc:** "Pass the schema and your component to `useComponent`:" is followed by no code; "`BarChart` is your own React component… The demo builds it with Recharts." The only ADK JS steps are the `change_background` `useFrontendTool` example from Frontend Tools.
- **Result:** "a bar chart of quarterly sales" gets a prose/table answer and no component (probe 2/2).
- **Confirmed by harness:** a guessed `useComponent({ name: "render_bar_chart", parameters: barChartPropsSchema, render: BarChart })` with a guessed `BarChart` (`ADDED:`, separate tab) renders the chart.

### [Components and surfaces](https://docs.copilotkit.ai/google-adk-js/generative-ui/components)
**#9 No ADK JS agent is given, and the ADK JS adapter never gives the model the generative UI guide: every `render_ui` operation is rejected and nothing renders.**
- Affects: Components and surfaces, Surfaces, Catalogs, Standard catalog, State and actions, Theming, Transports, Markdown mode, Adopt from A2UI.
- **Doc:** step 2 of "Try it" is a BuiltInAgent over TanStack AI with OpenAI only (no ADK tab); "Already have CopilotKit running? Do step 3 only… Your agent must pass the run's tools and context to its model, as in step 2." Markdown mode: "Any other agent needs one thing: put the run's context entries into its system prompt" (no ADK JS code).
- **Error:** on the Quickstart ADK agent the model calls `render_ui` without the guide; the result is `{"status":"error","applied":0,…"rejected":[{"reason":"operation needs \"version\":\"1.0\""}…],"reason":"every operation was rejected; nothing was rendered"}`; the chat shows a spinner that never stops. Markdown mode: the agent writes raw HTML instead of `a2ui` blocks. Probe 2/2 on every page.
- **Confirmed by harness:** `@ag-ui/adk-js` passes the run's tools but stores the run's context only in session state (`_ag_ui_context`). An `ADDED:` agent (`my_agent_ctx`) that appends those context entries to its instruction renders cards (Theming, Markdown mode, State and actions). Writing that instruction provider is guesswork the pages never show.

### [Dynamic Schema A2UI](https://docs.copilotkit.ai/google-adk-js/generative-ui/a2ui/dynamic-schema)
**#10 The catalog code is empty and no ADK JS agent is given; every generated surface fails validation.**
- **Doc:** "Declare your custom component definitions", "Implement the React renderers", "Wire definitions and renderers into a catalog" and "Pass the catalog to the provider" have no code; the only agent code is LangChain Python (`get_a2ui_tools`, `ChatOpenAI`).
- **Error:** on the catalog-free path (`a2ui: { injectA2UITool: true }`) Gemini calls `render_a2ui` and each surface fails: `A2UI render error: Validation failed for component 'Text' (target-title): variant: Invalid enum value… received 'subtitle1'`, `Validation failed for component 'Button' (export_btn): action: Expected object, received string` (probe 2/2).
- **Confirmed by harness:** the injected tool points the model to a guide "provided in context", which the ADK JS adapter keeps out of the prompt (see #9); an `ADDED:` agent that appends the context renders the dashboard.

### [Fixed Schema A2UI](https://docs.copilotkit.ai/google-adk-js/generative-ui/a2ui/fixed-schema)
**#11 The agent, its `display_flight` tool, the flight schema and the catalog are never given.**
- **Doc:** `agents: { "a2ui-fixed-schema": agent }` with `agent` never defined; the definitions, renderers and catalog steps have no code.
- **Result:** "Find me a flight from SFO to JFK on United for $289" gets a prose reply and no flight card (probe 2/2).

### [JSON Render](https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render)
**#12 `catalog.ts`, `registry.tsx`, `parseSpec` and the agent prompt are never shown.**
- **Doc:** "Copy `catalog.ts` and `registry.tsx`… Copy `json-render-renderer.tsx`." Only an excerpt is given, using `parseSpec` and `registry`, which are never defined; no ADK JS agent.
- **Result:** the excerpt cannot compile as given; the chat answers in markdown, no dashboard (probe 2/2).

### [Hashbrown](https://docs.copilotkit.ai/google-adk-js/generative-ui/hashbrown)
**#13 `HashBrownDashboard`, `HashBrownRenderMessage`, the UI kit and the agent prompt are never shown.**
- **Doc:** only the `chat.tsx` slot fragment and a three-line renderer excerpt; no ADK JS agent.
- **Result:** the chat answers in prose, no dashboard (probe 2/2).

### [Render agent state in your app](https://docs.copilotkit.ai/google-adk-js/shared-state/rendering-in-app)
**#14 The page crashes as published, and no ADK JS agent ever updates the canvas.**
- **Doc:** `<CopilotKit runtimeUrl="/api/copilotkit">` (no `agent`) with `const { agent, isReady } = useAgent();`, and "Ask the agent to add a task called 'Write the launch post'. A new item appears in the canvas list."
- **Error:** `useAgent: Agent 'default' not found after runtime sync (runtimeUrl=/api/copilotkit). Known agents: [...]`; the page shows "This page couldn't load… Reload to try again" (the Quickstart registers `my_agent`). Probe 2/2.
- **Confirmed by harness:** on the Quickstart's provider the canvas renders, but the agent answers "Done! I've added "Write the launch post" to your task list" while the canvas stays at 2 items: the page gives no ADK JS tool that writes `title` / `items`.

### [State Streaming](https://docs.copilotkit.ai/google-adk-js/shared-state/streaming)
**#15 The page shows no code for ADK JS.**
- **Doc:** "Not available for ADK JS yet" banner; the backend section names only LangChain Python / TypeScript mappings and has no code block (live page checked).
- **Result:** nothing to build; the route is a notes page only.

### [Headless Interrupts](https://docs.copilotkit.ai/google-adk-js/human-in-the-loop/headless)
**#16 `useHeadlessInterrupt` is never defined (⚠️: the main panel works).**
- **Doc:** "The same panel, built on the `useHeadlessInterrupt` hook from the snippet": `const { pending, resolve } = useHeadlessInterrupt("interrupt-headless");`.
- **Result:** no such snippet on the ADK JS page (live page checked), so that panel cannot run (kept verbatim, `?panel=raw`). The `useInterrupt({ renderInChat: false })` panel works: Book call → slot → "Your call with sales has been confirmed for Tue 3 PM."

### [Governed Action Approval UI](https://docs.copilotkit.ai/google-adk-js/human-in-the-loop/governed-actions)
**#17 The `useInterrupt` variant has no ADK JS backend (⚠️: the `useHumanInTheLoop` variant works).**
- **Doc:** the only agent is a LangChain Python `agent.py` calling `interrupt({"action": action})`.
- **Result:** ADK JS's own interrupt (`requireConfirmation`) carries `metadata.toolName`, not `metadata.action`, so `GovernedActionApproval` would render nothing. The `useHumanInTheLoop` card on `my_agent` works (Reject → "the Q3 report email hasn't been sent").

## Minor notes

- "Not available for ADK JS yet" banner on pages whose code works on ADK JS: CSS Customization, Slots, Frontend Tools, Tool Call Rendering, State Rendering, MCP Apps, Open Generative UI.
- Open, close, and feedback: `<CopilotSidebar defaultOpen={false} />` (and the popup / `isModalDefaultOpen={false}`) still starts open under `next dev`; `analytics` is never defined.
- CSS Customization: the demo-specific sections (`theme.css` scoping) have no code; `.copilotKitUserMessage { background }` paints the whole message row, not the bubble.
- Slots: `CustomToolbar`, `CustomCopyButton`, `CustomUserMessage` are never defined.
- Markdown Rendering: `.my-link` / `.my-heading` have no CSS given.
- Multimodal Attachments: `agentId="my-agent"` crashes with `useAgent: Agent 'my-agent' not found after runtime sync`; the Quickstart registers `my_agent` (`CHANGED:`). `toast` is never defined.
- Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them; `useThreads({ agentId: "default" })` needs the provider's agent renamed from the Quickstart's `my_agent`.
- Threads Drawer: `<YourMainContent />` is never defined.
- Tool Call Rendering: "Default tool rendering" and "Custom catch-all" have no ADK JS code; no backend for `search_flights`; the WeatherCard prints °F for a °C value.
- State Rendering: step 3 ("Subscribe to the agent state…") has no code; later snippets use `document` / `searches` keys and `sample_agent`, which do not match the page's notes agent; `NotesPanel` is never mounted.
- Surfaces: `shopUI` comes from `./catalog`, shown only on Catalogs; `Product` / `ProductRow` are never defined. State and actions: `Cart`, the `ProductCard` for `bind`, and the `z` / `createGenerativeUI` imports are missing. Adopt from A2UI: `Airport`, `Arrow` and the `z` import are never given.
- Components and surfaces pages: importing `standardUI` fails the route with `Module not found: Can't resolve 'maplibre-gl'` until `maplibre-gl` is installed; the React tab never mentions it. `zod` is imported but never installed by the pages.
- Dynamic Schema A2UI: the page names the injected tool `generate_a2ui`; 1.93 injects `render_a2ui`.
- MCP Apps: "Wire the runtime to your MCP server(s)" shows no ADK JS code (the only route is a BuiltInAgent on OpenAI; the Quickstart's ADK agent is swapped in, `CHANGED:`). Gemini skips the server's `read_me` tool in about half the runs and the Excalidraw frame stays empty.
- Open Generative UI: the "Enable it in the runtime" and provider code blocks are empty; `openGenerativeUI: { agents: ["my_agent"] }` is written from the prose (`ADDED:`).
- "Not available for ADK JS yet" banner on Interactivity pages whose code works: Shared State, Agent Read-Only Context, HITL Overview, Pausing the Agent for Input, Sub-agents.
- Shared State: the "Writing agent state" fragment calls `agent.setState({ language: newLanguage })` without spreading `agent.state` (the page says omitted keys are removed); `newLanguage` and imports are missing.
- Render agent state in your app: `Canvas.tsx` needs `"use client"`; `toggleItem` is never wired to any UI.
- Headless Interrupts: the first panel's snippet has no imports (`useCopilotKit`, `useAgent`, `useInterrupt`).
- HITL Overview: the page says to name `book_call` in the agent's instruction but gives no instruction (works without one).
- WebMCP: `searchOrders` is never defined.
- Next.js dev "N Issues" badge hidden with `devIndicators: false` (HARNESS, QA-RULES §1).

## Build-only

- Governed Action Approval UI: the render returns `null` where `useInterrupt` expects an element (TS2322); `z.record(z.unknown())` TS2554.
- Render agent state in your app: implicit-any `it` in `toggleItem` (TS7006).

- Slots: the Props Override snippet's `"data-testid"` fails `tsc` (TS2353).
- Multimodal Attachments: the `onError` snippet's `event.code` fails `tsc` (TS2339).
- JSON Render: `parseSpec` / `registry` are undefined (`tsc` errors).

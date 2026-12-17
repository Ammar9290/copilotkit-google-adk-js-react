import type { RouteMeta } from "@/lib/nav-config";

const CTRL = "Controlled";

/** Nav entries for this section, in doc-sidebar order. */
export const routes: RouteMeta[] = [
  {
    id: "tool-based",
    path: "/generative-ui/tool-based",
    title: "Components as Tools",
    docPath: "/generative-ui/tool-based",
    summary: "useComponent bar chart. ADK JS page: the useComponent call and BarChart are never shown; its ADK steps are the change_background frontend tool.",
    folder: CTRL,
    hasDemo: true,
    files: [
      "frontend/src/copilotkit/groups/genui.ts",
      "frontend/src/app/generative-ui/tool-based/_doc/app/page.tsx",
      "frontend/src/app/generative-ui/tool-based/_doc/bar-chart.tsx",
      "frontend/src/app/generative-ui/tool-based/demo-chat/page.tsx",
    ],
  },
  {
    id: "tool-rendering",
    path: "/generative-ui/tool-rendering",
    title: "Tool Call Rendering",
    docPath: "/generative-ui/tool-rendering",
    summary: "useRenderTool get_weather / search_flights cards; the page's ADK get_weather FunctionTool agent. Default / custom catch-all sections are empty for ADK JS.",
    folder: CTRL,
    hasDemo: true,
    nestedProvider: true,
    files: [
      "frontend/src/copilotkit/groups/genui.ts",
      "frontend/src/app/generative-ui/tool-rendering/_doc/app/page.tsx",
      "frontend/src/app/generative-ui/tool-rendering/_doc/app/tool-renderers.tsx",
      "frontend/src/app/generative-ui/tool-rendering/_doc/components/weather-card.tsx",
      "frontend/src/app/generative-ui/tool-rendering/_doc/components/flight-list-card.tsx",
      "frontend/src/app/generative-ui/tool-rendering/_doc/lib/parse-json-result.ts",
    ],
  },
  {
    id: "state-rendering",
    path: "/generative-ui/state-rendering",
    title: "State Rendering",
    docPath: "/generative-ui/state-rendering",
    summary: "set_notes FunctionTool writes ADK session state; NotesPanel (useAgent) renders agent.state.notes and writes preferences.",
    folder: CTRL,
    hasDemo: true,
    nestedProvider: true,
    files: [
      "frontend/src/copilotkit/groups/genui.ts",
      "frontend/src/app/generative-ui/state-rendering/_doc/app/notes-panel.tsx",
      "frontend/src/app/generative-ui/state-rendering/demo-chat/page.tsx",
    ],
  },
];

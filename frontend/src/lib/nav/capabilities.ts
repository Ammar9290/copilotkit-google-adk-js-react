import type { RouteMeta } from "@/lib/nav-config";

/** Nav entries for this section, in doc-sidebar order. */
export const routes: RouteMeta[] = [
  {
    id: "subagents",
    path: "/multi-agent/subagents",
    title: "Sub-agents",
    docPath: "/multi-agent/subagents",
    summary: "ADK supervisor with three AgentTool sub-agents; afterToolCallback writes `delegations` to shared state; DelegationLog (useAgent) renders it.",
    hasDemo: true,
    nestedProvider: true,
    files: [
      "frontend/src/copilotkit/groups/interactivity.ts",
      "frontend/src/app/multi-agent/subagents/_doc/app/delegation-log.tsx",
      "frontend/src/app/multi-agent/subagents/demo-chat/page.tsx",
    ],
  },
];

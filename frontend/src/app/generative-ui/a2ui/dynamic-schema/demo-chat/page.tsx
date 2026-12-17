"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/a2ui/dynamic-schema
 * Banner: "Not available for ADK JS yet." Steps 1-4 (definitions.ts, renderers.tsx, catalog.ts,
 * "Pass the catalog to the provider") show NO code on the ADK JS page, so there is no catalog to
 * pass. What the page does give for ADK JS: the runtime's catalog-free switch
 * (`a2ui: { injectA2UITool: true }`, app/api/copilotkit-a2ui-dynamic) and the "Agent setup" prose
 * (agent `a2ui_dynamic`, copilotkit/groups/genui-a2ui.ts). The A2UIMiddleware snippet of "I opted
 * out of auto-inject" is in ../_doc/a2ui-middleware.ts (not used: auto-inject is on).
 */
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: the page's provider code is empty

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

// ADDED: HARNESS: `?agent=a2ui_dynamic_ctx` runs the evidence agent (run context in the prompt)
function agentId(): string {
  if (typeof window === "undefined") return "a2ui_dynamic";
  return new URLSearchParams(window.location.search).get("agent") ?? "a2ui_dynamic";
}

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/a2ui/dynamic-schema" subtitle="a2ui: { injectA2UITool: true } · no catalog (empty on the page)">
      {/* ADDED: provider + chat ("use your own runtime URL and your own chat"); no catalog: its code is empty */}
      <CopilotKit runtimeUrl="/api/copilotkit-a2ui-dynamic" agent={agentId()} useSingleEndpoint={false}>
        <CopilotChat className="h-full" />
      </CopilotKit>
    </DemoFrame>
  );
}

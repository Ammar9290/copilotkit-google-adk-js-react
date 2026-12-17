"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/mcp-apps
 * Banner: "Not available for ADK JS yet." The page's frontend is prose only: "A plain
 * <CopilotChat /> is enough" (the demo's Chat component is not shown). The runtime is the page's
 * "MCP Apps with Intelligence" route, app/api/copilotkit-mcp-apps/[[...slug]]/route.ts.
 */
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: from the page's prose

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/mcp-apps" subtitle="mcpApps: Excalidraw · /api/copilotkit-mcp-apps · agent: my_agent">
      {/* CHANGED: HARNESS: runtimeUrl is this page's route; agent is the Quickstart's ADK agent */}
      <CopilotKit runtimeUrl="/api/copilotkit-mcp-apps" agent="my_agent" useSingleEndpoint={false}>
        {/* ADDED: "A plain <CopilotChat /> is enough" */}
        <CopilotChat className="h-full" />
      </CopilotKit>
    </DemoFrame>
  );
}

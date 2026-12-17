"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-rendering, "Per-tool renderers" (app/page.tsx)

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { ToolRenderers } from "./tool-renderers";

export default function Page() {
  return (
    // Use the agent name you registered on CopilotRuntime
    <CopilotKit runtimeUrl="/api/copilotkit" agent="tool_rendering"> {/* CHANGED: agent="default" -> the id the page's agent is registered under (copilotkit/groups/genui.ts) */}
      <ToolRenderers />
      <CopilotChat agentId="tool_rendering" className="h-full" /> {/* CHANGED: agentId="default" -> registered id; className ADDED: HARNESS fill the frame */}
    </CopilotKit>
  );
}

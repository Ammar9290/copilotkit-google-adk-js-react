"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render
 * Banner: "Not available for ADK JS yet." The page's only code is the chat.tsx fragment and a
 * json-render-renderer.tsx excerpt (../_doc/): catalog.ts, registry.tsx, parseSpec and the
 * agent's prompt are never shown, and there is no ADK JS agent. The excerpt cannot compile as
 * given, so this demo is what a reader can run from the page: the Quickstart agent (my_agent) in a
 * plain <CopilotChat /> (the slot override needs the missing renderer).
 */
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/json-render" subtitle="no renderer / catalog / agent on the page · agent: my_agent">
      {/* ADDED: HARNESS: the doc's chat.tsx minus the messageView slot (JsonRenderAssistantMessage cannot compile) */}
      <CopilotChat className="h-full" />
    </DemoFrame>
  );
}

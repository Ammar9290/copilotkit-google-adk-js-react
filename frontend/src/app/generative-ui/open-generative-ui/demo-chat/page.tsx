"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/open-generative-ui
 * Banner: "Not available for ADK JS yet." "Drop <CopilotChat /> into the page" shows no code on the
 * ADK JS page; its prose: "Wrap your app in CopilotKit and render <CopilotChat />" (the
 * designSkill prop is optional). The runtime is app/api/copilotkit-ogui/[[...slug]]/route.ts.
 */
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: from the page's prose

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/open-generative-ui" subtitle="openGenerativeUI · /api/copilotkit-ogui · agent: my_agent">
      {/* CHANGED: HARNESS: runtimeUrl is this page's route; agent is the Quickstart's ADK agent */}
      <CopilotKit runtimeUrl="/api/copilotkit-ogui" agent="my_agent" useSingleEndpoint={false}>
        {/* ADDED: "render <CopilotChat />" */}
        <CopilotChat className="h-full" />
      </CopilotKit>
    </DemoFrame>
  );
}

"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/voice
 *
 * Banner: "Not available for ADK JS yet." The page shows NO code (Frontend,
 * Backend, Custom transcription backends and "Driving the demo without a mic"
 * are prose only). Its prose: render `<CopilotChat />` from
 * `@copilotkit/react-core/v2` under a provider with
 * `runtimeUrl="/api/copilotkit-voice"`. Everything here is ADDED from that prose;
 * the runtime route is app/api/copilotkit-voice/[[...slug]]/route.ts (also ADDED).
 */
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

export default function Page() {
  return (
    <DemoFrame parentPath="/voice" subtitle="runtime: /api/copilotkit-voice, agent: my_agent">
      {/* ADDED: the page's prose names runtimeUrl="/api/copilotkit-voice" */}
      <CopilotKit runtimeUrl="/api/copilotkit-voice" agent="my_agent" useSingleEndpoint={false}>
        <CopilotChat className="h-full" />
      </CopilotKit>
    </DemoFrame>
  );
}

"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/standard-catalog, "Use it as it is"
import { CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: the snippet is a bare JSX tag
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { harnessAgent } from "../../../_harness/agent"; // ADDED: HARNESS

export function Providers({ children }: { children: React.ReactNode }) { // ADDED: wrapper around the snippet
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: standardUI }}
      agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent; ?agent= for evidence runs
      useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
    >
      {children}
    </CopilotKitProvider>
  );
}

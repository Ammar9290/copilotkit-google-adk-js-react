"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/from-a2ui, "Before and after" (After)
import { CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: the snippet is a bare JSX tag
import { harnessAgent } from "../../../_harness/agent"; // ADDED: HARNESS
import { appUI } from "./app-ui"; // ADDED: the snippet uses appUI from "Convert a custom catalog"

export function Providers({ children }: { children: React.ReactNode }) { // ADDED: wrapper around the snippet
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }}
      agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent; ?agent= for evidence runs
      useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
    >
      {children}
    </CopilotKitProvider>
  );
}

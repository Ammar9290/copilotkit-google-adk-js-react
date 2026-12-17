"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components, Try it › "Turn on generative UI" (app/providers.tsx)
import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import "@copilotkit/react-core/v2/styles.css";
import { harnessAgent } from "../../_harness/agent"; // ADDED: HARNESS

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit"
      agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent (the doc's provider has none, so "default"); ?agent= for evidence runs
      useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
      generativeUI={{ ui: standardUI }}
    >
      {children}
    </CopilotKitProvider>
  );
}

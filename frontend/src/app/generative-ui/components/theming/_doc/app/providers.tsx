"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/theming, "What is this?" (theme option)
import { CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: the snippet is a bare JSX tag
import { standardUI } from "@copilotkit/react-core/v2/generative-ui"; // ADDED: the snippet uses standardUI
import { harnessAgent } from "../../../_harness/agent"; // ADDED: HARNESS

export function Providers({ children }: { children: React.ReactNode }) { // ADDED: wrapper around the snippet
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit"
      generativeUI={{
        ui: standardUI,
        theme: {
          "--a2ui-color-accent": "#d97706",
          "--a2ui-font-family": "Inter, sans-serif",
          "--a2ui-radius-md": "10px",
        },
      }}
      agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent; ?agent= for evidence runs
      useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
    >
      {children}
    </CopilotKitProvider>
  );
}

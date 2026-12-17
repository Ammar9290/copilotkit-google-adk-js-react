"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/surfaces, "When a component fails" (the page's React provider)
import { CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: the snippet is a bare JSX tag
import { harnessAgent } from "../../../_harness/agent"; // ADDED: HARNESS
import { shopUI } from "./catalog"; // ADDED: the snippet uses shopUI

export function Providers({ children }: { children: React.ReactNode }) { // ADDED: wrapper around the snippet
  return (
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit"
      generativeUI={{
        ui: shopUI,
        errorBoundary: {
          onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
          fallback: ({ retry }) => <button onClick={retry}>Try again</button>,
        },
      }}
      agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent; ?agent= for evidence runs
      useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
    >
      {children}
    </CopilotKitProvider>
  );
}

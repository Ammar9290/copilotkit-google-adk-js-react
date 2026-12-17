"use client"; // ADDED: the provider holds React components (as the Components page says)
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/markdown-mode, "Turn it on" (app/providers.tsx)
import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { harnessAgent } from "../../../_harness/agent"; // ADDED: HARNESS

export function Providers({ children }: { children: React.ReactNode }) { // ADDED: the snippet is a bare JSX expression using {children}
  return ( // ADDED
<CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: standardUI, transport: "markdown" }}
  agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent; ?agent= for evidence runs
  useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
>
  {children}
</CopilotKitProvider>
  ); // ADDED
} // ADDED

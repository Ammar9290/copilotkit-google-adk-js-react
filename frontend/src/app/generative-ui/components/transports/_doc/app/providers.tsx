"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/transports
import { CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: the snippets are bare JSX tags
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";
import { harnessAgent } from "../../../_harness/agent"; // ADDED: HARNESS

// "Tool transport"
export function ToolProviders({ children }: { children: React.ReactNode }) { // ADDED: wrapper around the snippet
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: standardUI }}
      agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent; ?agent= for evidence runs
      useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
    >
      {children}
    </CopilotKitProvider>
  );
}

// "Markdown transport"
export function MarkdownProviders({ children }: { children: React.ReactNode }) { // ADDED: wrapper around the snippet
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: standardUI, transport: "markdown" }}
      agentId={harnessAgent()} // CHANGED: HARNESS: the Quickstart's my_agent; ?agent= for evidence runs
      useSingleEndpoint={false} // CHANGED: HARNESS: the Quickstart provider's transport setting
    >
      {children}
    </CopilotKitProvider>
  );
}

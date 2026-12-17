"use client";

import { CopilotChatConfigurationProvider } from "@copilotkit/react-core/v2";

import { harnessAgent } from "./agent";

/**
 * ADDED: HARNESS. The harness's root <CopilotKit agent="my_agent"> (components/providers.tsx) sets
 * a chat configuration, and a chat config's agentId wins over a nested provider's `agentId`. This
 * resets it to the demo's agent so `?agent=<id>` reaches the doc's bare <CopilotChat />. A reader's
 * app has no such outer provider.
 */
export function HarnessChatAgent({ children }: { children: React.ReactNode }) {
  return <CopilotChatConfigurationProvider agentId={harnessAgent()}>{children}</CopilotChatConfigurationProvider>;
}

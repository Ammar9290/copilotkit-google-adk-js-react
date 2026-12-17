"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: chat + the overrides tab's provider

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import { harnessAgent } from "../../_harness/agent"; // ADDED: HARNESS
import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { appUI } from "../_doc/app/app-ui";
import { Providers } from "../_doc/app/providers";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/standard-catalog
 * Tab 1: the provider with standardUI ("Use it as it is"). Tab 2: the "Replace a component" appUI
 * (Card -> MyCard) given to the provider. CopilotChat on the Quickstart's ADK agent (`my_agent`).
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/standard-catalog" subtitle="standardUI · agent: my_agent">
      <HarnessChatAgent>
        <DemoTabs
          tabs={[
            {
              id: "standard",
              label: "standardUI",
              render: () => (
                <Providers>
                  <CopilotChat className="h-full" />
                </Providers>
              ),
            },
            {
              id: "overrides",
              label: "overrides: Card -> MyCard",
              render: () => (
                // ADDED: HARNESS: the provider of the first snippet with ui: appUI
                <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: appUI }} agentId={harnessAgent()} useSingleEndpoint={false}>
                  <CopilotChat className="h-full" />
                </CopilotKitProvider>
              ),
            },
          ]}
        />
      </HarnessChatAgent>
    </DemoFrame>
  );
}

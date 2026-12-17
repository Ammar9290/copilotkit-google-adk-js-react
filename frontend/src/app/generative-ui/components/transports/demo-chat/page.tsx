"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat (the page shows none)

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { MarkdownProviders, ToolProviders } from "../_doc/app/providers";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/transports
 * Tab 1: the tool transport (default). Tab 2: transport: "markdown". CopilotChat on the
 * Quickstart's ADK agent (`my_agent`). The runtime `generativeUI: true` snippet is not used: the
 * shared runtime leaves it out, which the page says adds render_ui for every run that carries a
 * tool-transport catalog.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/transports" subtitle="tool / markdown transport · agent: my_agent">
      <HarnessChatAgent>
        <DemoTabs
          tabs={[
            { id: "tool", label: "Tool transport", render: () => <ToolProviders><CopilotChat className="h-full" /></ToolProviders> },
            { id: "markdown", label: "Markdown transport", render: () => <MarkdownProviders><CopilotChat className="h-full" /></MarkdownProviders> },
          ]}
        />
      </HarnessChatAgent>
    </DemoFrame>
  );
}

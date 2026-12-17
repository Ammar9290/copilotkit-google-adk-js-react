"use client";

//#region imports (Custom reasoning rendering: "Import the slot type and your component in page.tsx")
import type { CopilotChatReasoningMessage } from "@copilotkit/react-core/v2";
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { ReasoningBlock } from "./reasoning-block";
//#endregion

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/reasoning
 *
 * Banner: "Not available for ADK JS yet." The "Default reasoning rendering"
 * sample is another banner, and the `page.tsx` / `reasoning-block.tsx` tabs
 * under "Custom reasoning rendering" are EMPTY. The page gives the three
 * imports above and the slot path in prose (`messageView.reasoningMessage`).
 * The chat below and ./reasoning-block.tsx are harness-written (ADDED).
 */
void CopilotKit; // ADDED: the provider is the Quickstart's root <CopilotKit> (components/providers.tsx)

// ADDED: the page's prose: "pass a component to the reasoningMessage slot on messageView"
function ReasoningChat({ agentId }: { agentId?: string }) {
  return (
    <CopilotChat
      agentId={agentId}
      className="h-full"
      messageView={{
        reasoningMessage: ReasoningBlock as typeof CopilotChatReasoningMessage,
      }}
    />
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/reasoning" subtitle="agent: my_agent">
      <DemoTabs
        tabs={[
          { id: "custom", label: "reasoningMessage slot (my_agent)", render: () => <ReasoningChat /> },
          { id: "default", label: "default card (my_agent)", render: () => <CopilotChat className="h-full" /> }, // ADDED: zero-config default
          {
            id: "thinking",
            label: "harness: includeThoughts agent",
            render: () => <ReasoningChat agentId="harness_thinking" />, // ADDED: evidence tab (copilotkit/groups/basics.ts)
          },
        ]}
      />
    </DemoFrame>
  );
}

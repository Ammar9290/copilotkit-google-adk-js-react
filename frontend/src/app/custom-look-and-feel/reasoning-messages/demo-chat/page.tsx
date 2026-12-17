"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import { ContentChat, HeaderAndContentChat, HeaderChat, RenderPropChat } from "./reasoning";

// ADDED: HARNESS: each snippet's chat fills the tab panel
const fill = (node: React.ReactNode) => <div className="h-full [&>*]:h-full">{node}</div>;

/**
 * Tabs 1-4: the page's snippets on the Quickstart agent (my_agent), as a reader
 * following the page would run them. Last tab (ADDED, evidence only): the same
 * header + content slots on `harness_thinking`, the Quickstart agent plus Gemini's
 * `thinkingConfig.includeThoughts` (copilotkit/groups/basics.ts), which no page gives.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/reasoning-messages" subtitle="agent: my_agent">
      <DemoTabs
        tabs={[
          { id: "slots", label: "header + contentView", render: () => fill(<HeaderAndContentChat />) },
          { id: "header", label: "Custom header", render: () => fill(<HeaderChat />) },
          { id: "content", label: "Custom content", render: () => fill(<ContentChat />) },
          { id: "render-prop", label: "Render-prop", render: () => fill(<RenderPropChat />) },
          {
            id: "thinking",
            label: "harness: includeThoughts agent",
            render: () => fill(<HeaderAndContentChat agentId="harness_thinking" />), // ADDED: evidence tab
          },
        ]}
      />
    </DemoFrame>
  );
}

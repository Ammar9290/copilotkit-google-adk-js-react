"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import {
  Chat,
  CustomComponentChat,
  LabelsChat,
  OneButtonChat,
  PropsOverrideChat,
  ToolCallsChat,
  TwoLevelsChat,
} from "./slots";

// ADDED: HARNESS: each snippet's chat fills the tab panel
const fill = (node: React.ReactNode) => <div className="h-full [&>*]:h-full">{node}</div>;

export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/slots" subtitle="agent: my_agent">
      <DemoTabs
        tabs={[
          { id: "tailwind", label: "Tailwind classes", render: () => fill(<Chat />) },
          { id: "props", label: "Props override", render: () => fill(<PropsOverrideChat />) },
          { id: "custom", label: "Custom component", render: () => fill(<CustomComponentChat />) },
          { id: "two-levels", label: "Two levels deep", render: () => fill(<TwoLevelsChat />) },
          { id: "one-button", label: "One toolbar button", render: () => fill(<OneButtonChat />) },
          { id: "tool-calls", label: "Tool calls", render: () => fill(<ToolCallsChat />) },
          { id: "labels", label: "Labels", render: () => fill(<LabelsChat />) },
        ]}
      />
    </DemoFrame>
  );
}

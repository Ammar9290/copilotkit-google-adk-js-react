"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import {
  Base64UploadChat,
  ConfigurationChat,
  OnErrorChat,
  QuickStartChat,
  QuickStartVerbatimChat,
  UploadErrorsChat,
} from "./attachments";

// ADDED: HARNESS: each snippet's chat fills the tab panel
const fill = (node: React.ReactNode) => <div className="h-full [&>*]:h-full">{node}</div>;

export default function Page() {
  return (
    <DemoFrame parentPath="/multimodal-attachments" subtitle="agent: my_agent">
      <DemoTabs
        tabs={[
          { id: "quick-start", label: "Quick start", render: () => fill(<QuickStartChat />) },
          { id: "quick-start-verbatim", label: 'Quick start (agentId="my-agent")', render: () => fill(<QuickStartVerbatimChat />) },
          { id: "configuration", label: "Configuration", render: () => fill(<ConfigurationChat />) },
          { id: "base64", label: "onUpload (base64)", render: () => fill(<Base64UploadChat />) },
          { id: "upload-failed", label: "onUploadFailed", render: () => fill(<UploadErrorsChat />) },
          { id: "on-error", label: "onError", render: () => fill(<OnErrorChat />) },
        ]}
      />
    </DemoFrame>
  );
}

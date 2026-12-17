"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import { Chat, ClassStringChat, PlainTextChat } from "./markdown";

// ADDED: the page's components set `my-link` / `my-heading` but give no CSS for them ("your CSS");
// these rules only make the swap visible on screen.
const ADDED_CSS = `
.my-link { color: #c2185b; font-weight: 700; text-decoration: underline wavy; }
.my-heading { color: #6a1b9a; border-left: 4px solid #6a1b9a; padding-left: 8px; font-size: 1.25rem; font-weight: 700; }
`;

// ADDED: HARNESS: each snippet's chat fills the tab panel
const fill = (node: React.ReactNode) => <div className="h-full [&>*]:h-full">{node}</div>;

export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/markdown" subtitle="agent: my_agent">
      <style>{ADDED_CSS}</style>
      <DemoTabs
        tabs={[
          { id: "components", label: "components map (a, h2)", render: () => fill(<Chat />) },
          { id: "class", label: "class string", render: () => fill(<ClassStringChat />) },
          { id: "plain", label: "replace renderer (PlainText)", render: () => fill(<PlainTextChat />) },
        ]}
      />
    </DemoFrame>
  );
}

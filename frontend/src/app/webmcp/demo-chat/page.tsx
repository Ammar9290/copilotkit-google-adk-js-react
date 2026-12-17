"use client";

import { ModelContextInspector } from "../_harness/model-context-shim"; // ADDED: HARNESS: must load before OrderSearch registers

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat so the agent half ("Your agent calls the tool as before") is exercised

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { OrderSearch } from "../_doc/OrderSearch";

/**
 * https://docs.copilotkit.ai/google-adk-js/webmcp
 * OrderSearch (../_doc/OrderSearch.tsx, verbatim; `searchOrders` placeholder ADDED) under the
 * Quickstart's root provider (`my_agent`), beside a chat. Left: the harness's WebMCP stand-in,
 * listing what CopilotKit registered on document.modelContext and calling it like Chrome's inspector.
 * ../_doc/webmcp.ts (the no-agent CopilotKitCore sample) is not imported: same tool name.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/webmcp" subtitle="agent: my_agent · useFrontendTool searchOrders, webmcp: true">
      <OrderSearch /> {/* ADDED: HARNESS: mount the page's component ("inside your CopilotKitProvider") */}
      <div className="grid h-full grid-cols-[380px_1fr]">
        <aside className="overflow-auto border-r border-slate-200">
          <ModelContextInspector />
        </aside>
        <CopilotChat className="h-full" />
      </div>
    </DemoFrame>
  );
}

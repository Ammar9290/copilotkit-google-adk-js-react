"use client";

import { CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: the Quickstart's provider, agent id changed

import DocPage from "../_doc/app/page";

/**
 * https://docs.copilotkit.ai/google-adk-js/shared-state/agent-readonly
 * Agent: the page's instruction provider (reads AG_UI_CONTEXT_KEY), registered as `agent_readonly`
 * (copilotkit/groups/interactivity.ts). UI: ../_doc/app/page.tsx, verbatim (useAgentContext +
 * CopilotSidebar). The page says "Register `agent` with `ADKJSAgent`, as in the quickstart";
 * the provider below is the Quickstart's with the agent id changed to that agent.
 */
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="agent_readonly" useSingleEndpoint={false}> {/* CHANGED: agent id of the page's agent */}
      <div className="p-8 [&_input]:ml-2 [&_input]:rounded [&_input]:border [&_input]:px-2 [&_input]:py-1">
        <DocPage />
      </div>
    </CopilotKit>
  );
}

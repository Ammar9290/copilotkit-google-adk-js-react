"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: provider + chat to drive the supervisor

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { DelegationLog } from "../_doc/app/delegation-log";

/**
 * https://docs.copilotkit.ai/google-adk-js/multi-agent/subagents
 * Agent: the page's supervisor (three AgentTools + afterToolCallback writing `delegations`),
 * registered as `subagents` (copilotkit/groups/interactivity.ts). UI: ../_doc/app/delegation-log.tsx,
 * verbatim. The page never mounts DelegationLog; the provider is the Quickstart's with the agent id changed.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/multi-agent/subagents" subtitle="agent: subagents (supervisor → research / writing / critique)">
      <CopilotKit runtimeUrl="/api/copilotkit" agent="subagents" useSingleEndpoint={false}> {/* ADDED: HARNESS: the Quickstart's provider, agent id changed */}
        <div className="grid h-full grid-cols-[420px_1fr]">
          <aside data-testid="delegation-log" className="overflow-auto border-r border-slate-200 p-4 text-xs [&_li]:mb-3 [&_li]:rounded [&_li]:border [&_li]:border-slate-200 [&_li]:p-2 [&_li_p]:mt-1 [&_li_p]:line-clamp-6 [&_li_p]:text-slate-600">
            <p className="mb-2 font-semibold uppercase tracking-wide text-slate-500">DelegationLog</p>
            <DelegationLog /> {/* ADDED: HARNESS: mount the page's component */}
          </aside>
          <CopilotChat className="h-full" /> {/* ADDED: HARNESS */}
        </div>
      </CopilotKit>
    </DemoFrame>
  );
}

"use client";

import { CopilotChat, CopilotKit, useAgent } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: provider + chat to drive the agent; useAgent for the state readout

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { NotesPanel } from "../_doc/app/notes-panel";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/state-rendering
 * Agent: the page's set_notes FunctionTool + instruction, registered as `state_rendering`
 * (copilotkit/groups/genui.ts). UI: ../_doc/app/notes-panel.tsx, verbatim. The page never
 * mounts NotesPanel or names a chat; the provider below is the Quickstart's with the agent id
 * changed, and NotesPanel sits beside a CopilotChat.
 */

// ADDED: HARNESS: raw agent.state, so the viewer sees what NotesPanel reads
function StateReadout() {
  const { agent } = useAgent(); // ADDED
  return (
    <pre data-testid="agent-state" className="mt-4 whitespace-pre-wrap rounded bg-slate-50 p-2 text-xs text-slate-600">
      agent {agent.agentId}: {JSON.stringify(agent.state ?? {}, null, 2)}
    </pre>
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/state-rendering" subtitle="agent: state_rendering (set_notes)">
      {/* ADDED: HARNESS: the Quickstart's provider, agent id changed to the page's agent */}
      <CopilotKit runtimeUrl="/api/copilotkit" agent="state_rendering" useSingleEndpoint={false}>
        <div className="grid h-full grid-cols-[340px_1fr]">
          <aside className="overflow-auto border-r border-slate-200 p-4 text-sm" data-testid="notes-panel">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">NotesPanel</p>
            <NotesPanel /> {/* ADDED: HARNESS: mount the page's component */}
            <StateReadout />
          </aside>
          <CopilotChat className="h-full" /> {/* ADDED: HARNESS: a chat to talk to the agent */}
        </div>
      </CopilotKit>
    </DemoFrame>
  );
}

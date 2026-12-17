"use client";

import { CopilotChat, CopilotKit, useAgent } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: provider + chat to drive the agent; useAgent for the state readout

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { LanguageSwitch } from "../_doc/app/language-switch";
import { NotesPanel } from "../_doc/app/notes-panel";

/**
 * https://docs.copilotkit.ai/google-adk-js/shared-state
 * Agent: the page's set_notes FunctionTool + instruction, registered as `shared_state`
 * (copilotkit/groups/interactivity.ts). UI: ../_doc/app/notes-panel.tsx, verbatim, and the
 * "Writing agent state" fragment in ../_doc/app/language-switch.tsx. The page never mounts
 * NotesPanel or names a chat; the provider below is the Quickstart's with the agent id changed.
 */

// ADDED: HARNESS: raw agent.state, so the viewer sees what NotesPanel reads and writes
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
    <DemoFrame parentPath="/shared-state" subtitle="agent: shared_state (set_notes, {preferences?} / {notes?})">
      {/* ADDED: HARNESS: the Quickstart's provider, agent id changed to the page's agent */}
      <CopilotKit runtimeUrl="/api/copilotkit" agent="shared_state" useSingleEndpoint={false}>
        <div className="grid h-full grid-cols-[360px_1fr]">
          <aside className="overflow-auto border-r border-slate-200 p-4 text-sm [&_button]:mr-2 [&_button]:mb-2 [&_button]:rounded [&_button]:border [&_button]:px-2 [&_button]:py-1 [&_li]:ml-4 [&_li]:list-disc" data-testid="notes-panel">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">NotesPanel</p>
            <NotesPanel /> {/* ADDED: HARNESS: mount the page's component */}
            <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Writing agent state (fragment)</p>
            <LanguageSwitch /> {/* ADDED: HARNESS: mount the page's fragment */}
            <StateReadout />
          </aside>
          <CopilotChat className="h-full" /> {/* ADDED: HARNESS: a chat to talk to the agent */}
        </div>
      </CopilotKit>
    </DemoFrame>
  );
}

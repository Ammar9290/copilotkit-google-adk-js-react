"use client";

import { CopilotSidebar, useAgent } from "@copilotkit/react-core/v2";

import { Canvas } from "../_doc/components/Canvas";

/**
 * HARNESS copy of ../_doc/app/page.tsx with one change: it runs under the Quickstart's root provider
 * (agent="my_agent"), the only agent a reader who followed the Quickstart has. The agent is the
 * Quickstart's plain agent: this page gives no ADK JS agent that writes `title` / `items`.
 */

// ADDED: HARNESS: raw agent.state, so the viewer sees what Canvas reads
function StateReadout() {
  const { agent } = useAgent(); // ADDED
  return (
    <pre data-testid="agent-state" className="mt-6 whitespace-pre-wrap rounded bg-slate-50 p-2 text-xs text-slate-600">
      agent {agent.agentId}: {JSON.stringify(agent.state ?? {}, null, 2)}
    </pre>
  );
}

export default function Page() {
  return (
    <> {/* CHANGED: the doc's <CopilotKit runtimeUrl="/api/copilotkit"> (no agent) replaced by the Quickstart's root provider (components/providers.tsx: agent="my_agent"). A nested second provider on my_agent timed out joining the Intelligence channel on every run. */}
      <div className="app-shell max-w-xl p-8 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_li]:py-1 [&_li_button]:ml-3 [&_li_button]:rounded [&_li_button]:border [&_li_button]:px-2 [&_li_button]:text-xs [&_li[data-done=true]]:line-through">
        {/* Your app UI, driven by agent.state */}
        <Canvas />
        <StateReadout /> {/* ADDED: HARNESS */}
        {/* Chat is just another consumer of the same agent */}
        <CopilotSidebar defaultOpen /> {/* CHANGED: defaultOpen so the recorder sees the chat (HARNESS) */}
      </div>
    </>
  );
}

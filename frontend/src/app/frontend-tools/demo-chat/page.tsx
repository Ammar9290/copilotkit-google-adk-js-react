"use client";

import { useCallback, useState } from "react"; // ADDED
import Link from "next/link"; // ADDED: HARNESS
import { CopilotChat, useFrontendTools } from "@copilotkit/react-core/v2"; // ADDED: CopilotChat to talk to the agent; useFrontendTools for the list section

import { BackgroundTool } from "./background-tool";

/**
 * https://docs.copilotkit.ai/google-adk-js/frontend-tools
 *
 * Agent: the page's `Agent` (instruction names change_background), registered
 * as `frontend_tools` in copilotkit/groups/basics.ts. Tool: ./background-tool.tsx,
 * verbatim. "Render <BackgroundTool /> anywhere inside your CopilotKit provider."
 *
 * HARNESS: no DemoFrame here. Its white background would cover document.body,
 * which is what the tool paints.
 */

// ADDED: `reports` and `navigate` are never defined on the page ("Registering a list of tools")
const reports = [
  { id: "q1", title: "Q1 sales" },
  { id: "q2", title: "Q2 sales" },
];

function ReportTools() {
  const [opened, setOpened] = useState<string | null>(null); // ADDED
  const navigate = useCallback((path: string) => setOpened(path), []); // ADDED: stand-in router (stable, so the deps array holds)

  //#region use-frontend-tools (Registering a list of tools)
  useFrontendTools(
    reports.map((report) => ({
      name: `open_${report.id}`,
      description: `Open the ${report.title} report`,
      handler: async () => navigate(`/reports/${report.id}`),
    })),
    [navigate],
  );
  //#endregion

  return opened ? <p className="text-sm text-slate-700">navigate(&quot;{opened}&quot;) called</p> : null; // ADDED
}

export default function Page() {
  return (
    <div className="flex h-dvh">
      {/* ADDED: HARNESS: transparent pane so the body background the tool sets is visible */}
      <section className="flex min-w-0 flex-1 flex-col gap-3 p-8">
        <div className="flex items-baseline gap-3">
          <h1 className="text-xl font-semibold text-slate-900">Frontend Tools</h1>
          <Link href="/frontend-tools" className="text-xs text-slate-600 underline">← Notes &amp; source</Link>
        </div>
        <p className="max-w-md text-sm text-slate-700">
          Ask the agent to change the background. The page body behind this text is what the tool paints.
        </p>
        <ReportTools />
      </section>
      <aside className="h-full w-[460px] shrink-0 border-l border-slate-200 bg-white">
        <BackgroundTool />
        <CopilotChat agentId="frontend_tools" className="h-full" /> {/* CHANGED: agent id; page's agent is registered as frontend_tools */}
      </aside>
    </div>
  );
}

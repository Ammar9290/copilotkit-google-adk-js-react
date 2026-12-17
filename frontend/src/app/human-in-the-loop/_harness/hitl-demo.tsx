"use client";

/**
 * ADDED: HARNESS. The HITL Overview and useInterrupt pages carry the same three steps. Each tab
 * mounts the page's component next to a chat on the agent it belongs to (one useInterrupt per
 * agent, as the page says), inside the Quickstart's provider with the agent id changed:
 *  - book_call: <BookCallTool /> (useHumanInTheLoop). The page says to name book_call in the
 *    agent's instruction but gives no instruction, so this runs on the Quickstart's `my_agent`.
 *  - scheduler: <MeetingPicker /> + the page's `scheduler` agent (requestInputTool) = `hitl_scheduler`.
 *  - file_manager: <ToolApproval /> + the page's `file_manager` agent (delete_file,
 *    requireConfirmation) = `hitl_file_manager`.
 * `?tab=<id>` opens a tab directly (the recorder uses it).
 */

import { useEffect, useState } from "react";
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

import { BookCallTool } from "../_doc/app/book-call-tool";
import { MeetingPicker } from "../_doc/app/meeting-picker";
import { ToolApproval } from "../_doc/app/tool-approval";

const TABS = {
  book_call: { label: "useHumanInTheLoop · book_call", agent: "my_agent", hint: "Book a call about the Q3 roadmap." },
  scheduler: { label: "useInterrupt · requestInputTool", agent: "hitl_scheduler", hint: "Book a meeting about the launch plan." },
  file_manager: { label: "useInterrupt · requireConfirmation", agent: "hitl_file_manager", hint: "Delete the file notes.txt." },
} as const;
type TabId = keyof typeof TABS;

export function HitlDemo({ initial }: { initial: TabId }) {
  const [tab, setTab] = useState<TabId>(initial);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tab");
    if (q && q in TABS) setTab(q as TabId);
  }, []);
  const t = TABS[tab];

  return (
    <div className="flex h-full flex-col">
      <nav className="flex shrink-0 gap-2 border-b border-slate-200 px-4 py-2 text-xs">
        {(Object.keys(TABS) as TabId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded px-2 py-1 ${id === tab ? "bg-slate-900 text-white" : "border border-slate-300 text-slate-700"}`}
          >
            {TABS[id].label}
          </button>
        ))}
        <span className="ml-auto self-center text-slate-500">agent: {t.agent} · try: “{t.hint}”</span>
      </nav>
      <div className="min-h-0 flex-1 [&_.copilotKitMessages_button]:mr-2 [&_.copilotKitMessages_button]:rounded [&_.copilotKitMessages_button]:border [&_.copilotKitMessages_button]:px-2 [&_.copilotKitMessages_button]:py-1">
        <CopilotKit key={tab} runtimeUrl="/api/copilotkit" agent={t.agent} useSingleEndpoint={false}>
          {tab === "book_call" && <BookCallTool />}
          {tab === "scheduler" && <MeetingPicker />}
          {tab === "file_manager" && <ToolApproval />}
          <CopilotChat className="h-full" />
        </CopilotKit>
      </div>
    </div>
  );
}

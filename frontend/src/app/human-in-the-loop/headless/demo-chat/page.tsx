"use client";

import { useEffect, useState } from "react"; // ADDED: HARNESS
import { CopilotKit, UseAgentUpdate, useAgent } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: provider; useAgent for the transcript readout

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HeadlessInterruptPanel, HeadlessInterruptPanelRaw } from "../_doc/headless-interrupt-panel";

/**
 * https://docs.copilotkit.ai/google-adk-js/human-in-the-loop/headless
 * Runtime: the page's own route (app/api/copilotkit-headless-interrupts, `interrupt-headless`).
 * UI: the page's HeadlessInterruptPanel, no chat. `?panel=raw` mounts HeadlessInterruptPanelRaw
 * instead (it calls `useHeadlessInterrupt`, which the page never defines).
 */

// ADDED: HARNESS: the agent's messages, so the viewer sees the run resume after a slot is picked
function Transcript() {
  const { agent } = useAgent({ agentId: "interrupt-headless", updates: [UseAgentUpdate.OnMessagesChanged, UseAgentUpdate.OnRunStatusChanged] });
  return (
    // copilotKitHarnessTranscript: the recorder's "chat ready" check matches [class*="copilotKit"]; this demo has no chat
    <div data-testid="transcript" className="copilotKitHarnessTranscript mt-6 space-y-1 rounded bg-slate-50 p-3 text-xs text-slate-700">
      <p className="font-semibold text-slate-500">HARNESS: agent.messages ({agent.isRunning ? "running" : "idle"})</p>
      {agent.messages.map((m) => (
        <p key={m.id}>
          <span className="font-mono text-slate-500">{m.role}:</span>{" "}
          {typeof m.content === "string" ? m.content : JSON.stringify(m.content ?? (m as { toolCalls?: unknown }).toolCalls ?? "")}
        </p>
      ))}
    </div>
  );
}

export default function Page() {
  const [raw, setRaw] = useState(false); // ADDED: HARNESS
  useEffect(() => setRaw(new URLSearchParams(window.location.search).get("panel") === "raw"), []);
  return (
    <DemoFrame parentPath="/human-in-the-loop/headless" subtitle={`agent: interrupt-headless (own route) · ${raw ? "HeadlessInterruptPanelRaw" : "HeadlessInterruptPanel"}`}>
      {/* CHANGED: the Quickstart's provider pointed at the page's own route */}
      <CopilotKit runtimeUrl="/api/copilotkit-headless-interrupts" useSingleEndpoint={false}>
        <div className="max-w-2xl p-8 text-sm [&_button]:mr-2 [&_button]:mt-2 [&_button]:rounded [&_button]:border [&_button]:px-3 [&_button]:py-1">
          {raw ? <HeadlessInterruptPanelRaw /> : <HeadlessInterruptPanel />}
          <Transcript />
        </div>
      </CopilotKit>
    </DemoFrame>
  );
}

"use client";
// https://docs.copilotkit.ai/google-adk-js/human-in-the-loop, "Ask before a tool runs" (app/page.tsx), verbatim
// (same code on /human-in-the-loop/useInterrupt)

import { useInterrupt } from "@copilotkit/react-core/v2";

export function ToolApproval() {
  useInterrupt({
    render: ({ interrupt, resolve }) => (
      <div>
        <p>Allow {String(interrupt?.metadata?.toolName ?? "this tool")} to run?</p>
        <button onClick={() => resolve({ approved: true })}>Approve</button>
        <button onClick={() => resolve({ approved: false })}>Reject</button>
      </div>
    ),
  });
  return null;
}

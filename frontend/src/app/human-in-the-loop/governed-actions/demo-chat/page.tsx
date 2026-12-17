"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat to talk to the agent

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { GovernedActionApproval, GovernedActionTool } from "../_doc/governed-action";

/**
 * https://docs.copilotkit.ai/google-adk-js/human-in-the-loop/governed-actions
 * UI: ../_doc/governed-action.tsx, verbatim (both the useInterrupt and the useHumanInTheLoop variants
 * mounted). The page gives no ADK JS agent (its backend is LangChain Python), so the chat runs on the
 * Quickstart's `my_agent` (root provider): `approve_governed_action` is a frontend tool, so it
 * reaches the agent with no backend change. Nothing on the ADK side raises an interrupt carrying
 * `metadata.action`, so GovernedActionApproval stays idle.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop/governed-actions" subtitle="agent: my_agent · useHumanInTheLoop approve_governed_action">
      <GovernedActionApproval /> {/* ADDED: HARNESS: mount the page's component */}
      <GovernedActionTool /> {/* ADDED: HARNESS: mount the page's component */}
      <div className="h-full [&_section_button]:rounded [&_section_button]:border [&_section_button]:px-3 [&_section_button]:py-1">
        <CopilotChat className="h-full" /> {/* ADDED: HARNESS */}
      </div>
    </DemoFrame>
  );
}

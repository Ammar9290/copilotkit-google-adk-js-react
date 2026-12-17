"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HitlDemo } from "../../_harness/hitl-demo";

/**
 * https://docs.copilotkit.ai/google-adk-js/human-in-the-loop/useInterrupt
 * Same three steps as the HITL Overview (identical code on both pages: ../../_doc/app/*.tsx,
 * agents in copilotkit/groups/interactivity.ts). Opens on the requestInputTool interrupt tab.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop/useInterrupt" subtitle="useInterrupt (requestInputTool / requireConfirmation)">
      <HitlDemo initial="scheduler" />
    </DemoFrame>
  );
}

"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HitlDemo } from "../_harness/hitl-demo";

/**
 * https://docs.copilotkit.ai/google-adk-js/human-in-the-loop
 * The page's three steps (../_doc/app/*.tsx, verbatim; agents in copilotkit/groups/interactivity.ts),
 * one tab each. Opens on the useHumanInTheLoop tab (Pattern 1).
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/human-in-the-loop" subtitle="useHumanInTheLoop + useInterrupt (requestInputTool / requireConfirmation)">
      <HitlDemo initial="book_call" />
    </DemoFrame>
  );
}

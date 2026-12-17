"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import DocPage from "../_doc/app/page";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-rendering
 * The page's app/page.tsx (own <CopilotKit> provider) + tool-renderers.tsx + cards, under ../_doc/
 * in the doc's folder layout. Agent: the page's get_weather FunctionTool agent, registered as
 * `tool_rendering` (copilotkit/groups/genui.ts). The page gives no backend for search_flights.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/tool-rendering" subtitle="agent: tool_rendering (get_weather)">
      <DocPage />
    </DemoFrame>
  );
}

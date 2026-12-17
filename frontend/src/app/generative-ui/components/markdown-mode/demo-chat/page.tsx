"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat (the page shows none)

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { Providers } from "../_doc/app/providers";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/markdown-mode
 * The page's provider (standardUI, transport: "markdown") around a CopilotChat on the Quickstart's
 * ADK agent (`my_agent`). The page: "Any other agent needs one thing: put the run's context entries
 * into its system prompt", with no ADK JS code for it.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/markdown-mode" subtitle="standardUI · transport: markdown · agent: my_agent">
      <HarnessChatAgent>
        <Providers>
          <CopilotChat className="h-full" />
        </Providers>
      </HarnessChatAgent>
    </DemoFrame>
  );
}

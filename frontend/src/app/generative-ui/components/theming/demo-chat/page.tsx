"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat (the page shows none)

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { Providers } from "../_doc/app/providers";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/theming
 * The page's provider with a theme (amber accent, Inter, 10px radius) around a CopilotChat on the
 * Quickstart's ADK agent (`my_agent`).
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/theming" subtitle="standardUI + theme · agent: my_agent">
      <HarnessChatAgent>
        <Providers>
          <CopilotChat className="h-full" />
        </Providers>
      </HarnessChatAgent>
    </DemoFrame>
  );
}

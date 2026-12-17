"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat (the page shows none)

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { Providers } from "../_doc/app/providers";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/from-a2ui
 * The "After" provider with the converted appUI (standardUI + Airport + Arrow) around a CopilotChat
 * on the Quickstart's ADK agent (`my_agent`); the "Runtime, after" is the shared runtime as it is
 * (no a2ui option). The "Use 1.0 with the React a2ui renderer" path (a2ui={{ catalog:
 * basicCatalogV1 }}) is not built: it needs an agent that emits a2ui_operations, which the page
 * does not give for ADK JS.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/from-a2ui" subtitle="appUI (standardUI + Airport, Arrow) · agent: my_agent">
      <HarnessChatAgent>
        <Providers>
          <CopilotChat className="h-full" />
        </Providers>
      </HarnessChatAgent>
    </DemoFrame>
  );
}

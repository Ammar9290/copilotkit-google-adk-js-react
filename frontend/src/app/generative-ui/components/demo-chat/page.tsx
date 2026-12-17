"use client";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HarnessChatAgent } from "../_harness/chat-agent"; // ADDED: HARNESS

import { Providers } from "../_doc/app/providers";
import DocPage from "../_doc/app/page";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components
 * "Already have CopilotKit running? Do step 3 only": the Quickstart's runtime and ADK agent
 * (`my_agent`, gemini-3.8-flash) stay as they are; step 3's providers.tsx + page.tsx are verbatim
 * under ../_doc/app/. Step 2's runtime (a BuiltInAgent over TanStack AI + OpenAI) is not an ADK
 * agent and is not used. The doc's app/layout.tsx wraps every page in <Providers>; here it wraps
 * only this demo, because the harness's root provider serves every other route.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components" subtitle="standardUI · agent: my_agent (Quickstart ADK agent)">
      {/* ADDED: HARNESS: the doc's layout.tsx puts <Providers> around {children} */}
      <div className="h-full">
        <HarnessChatAgent>
          <Providers>
            <DocPage />
          </Providers>
        </HarnessChatAgent>
      </div>
    </DemoFrame>
  );
}

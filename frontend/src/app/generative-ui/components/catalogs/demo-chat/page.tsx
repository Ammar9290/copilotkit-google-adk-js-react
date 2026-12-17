"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat (the page shows none)

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { Providers } from "../_doc/app/providers";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/catalogs
 * The page's app/catalog.tsx (shopUI: ProductGrid + ProductCard) given to the provider, verbatim,
 * with a CopilotChat on the Quickstart's ADK agent (`my_agent`). The page gives no ADK agent.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/catalogs" subtitle="shopUI (ProductGrid, ProductCard) · agent: my_agent">
      <HarnessChatAgent>
        <Providers>
          <CopilotChat className="h-full" />
        </Providers>
      </HarnessChatAgent>
    </DemoFrame>
  );
}

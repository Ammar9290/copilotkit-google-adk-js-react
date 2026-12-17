"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat (the page shows none)

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { PRODUCTS } from "../../_harness/stand-ins"; // ADDED: HARNESS sample products for the fallback row
import { FeaturedProducts } from "../_doc/app/page";
import { Providers } from "../_doc/app/providers";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/surfaces
 * The page's FeaturedProducts target ("featured", shopUI limited to ProductGrid + ProductCard) above
 * a CopilotChat, under the page's provider (errorBoundary snippet). shopUI comes from the Catalogs
 * page. Agent: the Quickstart's `my_agent`; the page gives no ADK agent.
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/surfaces" subtitle="target: featured · shopUI · agent: my_agent">
      <HarnessChatAgent>
        <Providers>
          <div className="flex h-full flex-col">
            <section className="max-h-[50%] shrink-0 overflow-auto border-b border-slate-200 p-4" data-testid="featured-area">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Featured products (target &quot;featured&quot;)</p>
              <FeaturedProducts products={PRODUCTS} /> {/* ADDED: HARNESS: mount the page's component */}
            </section>
            <div className="min-h-0 flex-1">
              <CopilotChat className="h-full" />
            </div>
          </div>
        </Providers>
      </HarnessChatAgent>
    </DemoFrame>
  );
}

"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: the page gives no provider or chat for these catalogs

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import { harnessAgent } from "../../_harness/agent"; // ADDED: HARNESS
import { HarnessChatAgent } from "../../_harness/chat-agent"; // ADDED: HARNESS
import { CartReadout, useCart } from "../../_harness/stand-ins"; // ADDED: HARNESS
import { CartActions, shopUI as actionsUI } from "../_doc/app/catalog-actions";
import { CartState, shopUI as stateUI } from "../_doc/app/catalog-state";
import { shopUI as writableUI } from "../_doc/app/catalog-writable";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/components/state-and-actions
 * The page declares `shopUI` three times (state + bind, functions + events, writable), each a
 * fragment; each tab gives one of them to a provider (the Catalogs page's provider line) with a
 * CopilotChat on the Quickstart's ADK agent (`my_agent`). Cart is a harness stand-in.
 */
function ActionsTab() {
  const cart = useCart(); // ADDED: HARNESS
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: actionsUI }} agentId={harnessAgent()} useSingleEndpoint={false}>
      <CartActions cart={cart} />
      <div className="grid h-full grid-rows-[auto_1fr]">
        <div className="border-b border-slate-200 p-2"><CartReadout cart={cart} /></div>
        <CopilotChat className="h-full" />
      </div>
    </CopilotKitProvider>
  );
}

function StateTab() {
  const cart = useCart(); // ADDED: HARNESS
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: stateUI }} agentId={harnessAgent()} useSingleEndpoint={false}>
      <CartState cart={cart} />
      <div className="grid h-full grid-rows-[auto_1fr]">
        <div className="flex items-center gap-2 border-b border-slate-200 p-2">
          <button className="rounded border px-2 py-1 text-xs" onClick={() => cart.addItem("p1", 1)}>App: add p1 to cart</button>
          <CartReadout cart={cart} />
        </div>
        <CopilotChat className="h-full" />
      </div>
    </CopilotKitProvider>
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/components/state-and-actions" subtitle="functions / state / writable · agent: my_agent">
      <HarnessChatAgent>
        <DemoTabs
          tabs={[
            { id: "actions", label: "Run your code on a click", render: () => <ActionsTab /> },
            { id: "state", label: "Show live app state", render: () => <StateTab /> },
            {
              id: "writable",
              label: "Keep what the user types",
              render: () => (
                <CopilotKitProvider runtimeUrl="/api/copilotkit" generativeUI={{ ui: writableUI }} agentId={harnessAgent()} useSingleEndpoint={false}>
                  <CopilotChat className="h-full" />
                </CopilotKitProvider>
              ),
            },
          ]}
        />
      </HarnessChatAgent>
    </DemoFrame>
  );
}

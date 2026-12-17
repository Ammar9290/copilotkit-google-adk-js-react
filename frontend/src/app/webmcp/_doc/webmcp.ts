// https://docs.copilotkit.ai/google-adk-js/webmcp, "Use it with no agent" (webmcp.ts), verbatim.
// HARNESS: not imported by the demo: it would register a second `searchOrders` on the same page.

import { CopilotKitCore } from "@copilotkit/core";
import { z } from "zod";

import { searchOrders } from "./search-orders"; // ADDED: the page never defines searchOrders

export const copilotkit = new CopilotKitCore({
  tools: [
    {
      name: "searchOrders",
      description: "Search the signed-in user's orders by status",
      parameters: z.object({
        status: z.enum(["open", "shipped", "delivered"]),
      }),
      handler: async ({ status }) => {
        const orders = await searchOrders(status);
        return JSON.stringify(orders);
      },
      webmcp: true,
    },
  ],
});

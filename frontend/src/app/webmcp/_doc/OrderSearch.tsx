"use client";
// https://docs.copilotkit.ai/google-adk-js/webmcp, "Add webmcp: true" (OrderSearch.tsx), verbatim

import { useFrontendTool } from "@copilotkit/react-core/v2";
import { z } from "zod";

import { searchOrders } from "./search-orders"; // ADDED: the page never defines searchOrders

export function OrderSearch() {
  useFrontendTool({
    name: "searchOrders",
    description: "Search the signed-in user's orders by status",
    parameters: z.object({
      status: z.enum(["open", "shipped", "delivered"]),
    }),
    handler: async ({ status }) => {
      const orders = await searchOrders(status);
      return JSON.stringify(orders);
    },
    webmcp: true, // [!code highlight]
  });

  return null;
}

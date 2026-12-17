//#region background-tool (https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-based, "Register the tool in the browser", app/page.tsx)
"use client";

import { z } from "zod";
import { useFrontendTool } from "@copilotkit/react-core/v2";

export function BackgroundTool() {
  useFrontendTool({
    name: "change_background",
    description: "Change the page background.",
    parameters: z.object({
      background: z.string().describe("A CSS background value, such as a gradient."),
    }),
    handler: async ({ background }) => {
      document.body.style.background = background;
      return { status: "success" };
    },
  });
  return null;
}
//#endregion

"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/a2ui/fixed-schema
 * Banner: "Not available for ADK JS yet." What the ADK JS page gives: the install step, the
 * provider snippet (../_doc/app/page.tsx), the runtime literal (app/api/copilotkit-a2ui-fixed-schema)
 * and the Book button's schema JSON. Definitions, renderers, catalog, the agent, its
 * display_flight tool and the flight schema are not shown (catalog: an ADDED basic-only stand-in;
 * agent: the Quickstart agent).
 */
import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import DocPage from "../_doc/app/page";

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/a2ui/fixed-schema" subtitle="a2ui-fixed-schema · injectA2UITool: false · no display_flight tool on the page">
      <DocPage />
    </DemoFrame>
  );
}

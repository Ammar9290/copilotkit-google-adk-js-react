"use client";

//#region basic-setup (the page's only code block; its "Code example" section is empty, live page checked 2026-12-17)
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
//#endregion

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

/**
 * https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat
 *
 * Banner: "Not available for ADK JS yet." The "Code example" heading promises
 * "A component that renders the chat" (with `useAgenticChatSuggestions`), but
 * no code follows it on the ADK JS page. Everything below the imports is the
 * harness's own minimal mount, so the route exists and can be probed.
 */
void CopilotKit; // ADDED: the provider is the Quickstart's root <CopilotKit> (components/providers.tsx)

export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/chat" subtitle="agent: my_agent">
      {/* ADDED: the page gives no component; a bare <CopilotChat> filling its container */}
      <CopilotChat className="h-full" />
    </DemoFrame>
  );
}

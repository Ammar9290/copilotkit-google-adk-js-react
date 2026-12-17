"use client";

//#region basic-setup (the page's only code block; "The example below opens the popup by default..." has no example under it, live page checked 2026-12-17)
import { CopilotKit, CopilotPopup } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
//#endregion

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

/**
 * https://docs.copilotkit.ai/google-adk-js/prebuilt-components/popup
 *
 * Banner: "Not available for ADK JS yet." The page says "The example below
 * opens the popup by default and customizes the input placeholder via
 * `labels`", but no example follows. Everything below the imports is the
 * harness's own minimal mount.
 */
void CopilotKit; // ADDED: the provider is the Quickstart's root <CopilotKit> (components/providers.tsx)

// ADDED: stand-in for the page's (never shown) <MainContent /> demo component
function MainContent() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">Your App</h1>
      <p className="mt-2 text-slate-500">Main content; the popup overlays it.</p>
    </main>
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/popup" subtitle="agent: my_agent">
      <MainContent />
      {/* ADDED: the page's prose (opens by default, placeholder via `labels`); no example code is given */}
      <CopilotPopup defaultOpen={true} labels={{ chatInputPlaceholder: "Ask the popup..." }} />
    </DemoFrame>
  );
}

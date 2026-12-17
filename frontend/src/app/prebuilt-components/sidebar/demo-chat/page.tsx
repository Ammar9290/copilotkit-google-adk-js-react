"use client";

//#region basic-setup (the page's only code block; the setup and "Configuring the sidebar" examples are missing, live page checked 2026-12-17)
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
//#endregion

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

/**
 * https://docs.copilotkit.ai/google-adk-js/prebuilt-components/sidebar
 *
 * Banner: "Not available for ADK JS yet." The page names `<MainContent />` and
 * `<Suggestions />` and says "The example below opens the sidebar by default
 * and targets a named agent", but shows no example. Everything below the
 * imports is the harness's own minimal mount.
 */
void CopilotKit; // ADDED: the provider is the Quickstart's root <CopilotKit> (components/providers.tsx)

// ADDED: stand-in for the page's (never shown) <MainContent /> demo component
function MainContent() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">Your App</h1>
      <p className="mt-2 text-slate-500">Main content; the sidebar docks beside it.</p>
    </main>
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/sidebar" subtitle="agent: my_agent">
      <MainContent />
      {/* ADDED: the page's prose ("opens the sidebar by default"); no example code is given */}
      <CopilotSidebar defaultOpen={true} />
    </DemoFrame>
  );
}

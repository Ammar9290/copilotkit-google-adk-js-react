"use client"; // ADDED: the provider is a client component

import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: the page's snippet shows no imports for CopilotKit

import { catalog } from "./a2ui/catalog";

// ADDED: wrapper component; the page shows the provider JSX alone (around `{children}`)
export default function Page() {
  return (
    // CHANGED: HARNESS: runtimeUrl was "/api/copilotkit"; agent="a2ui-fixed-schema" ADDED (the runtime's only agent id)
    <CopilotKit runtimeUrl="/api/copilotkit-a2ui-fixed-schema" agent="a2ui-fixed-schema" useSingleEndpoint={false} a2ui={{ catalog }}>
      {/* ADDED: {children} is the reader's app; here a chat */}
      <CopilotChat className="h-full" />
    </CopilotKit>
  );
}

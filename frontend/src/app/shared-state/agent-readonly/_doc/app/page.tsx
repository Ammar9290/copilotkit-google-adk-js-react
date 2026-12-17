"use client";
// https://docs.copilotkit.ai/google-adk-js/shared-state/agent-readonly, "Publish a value from your page" (app/page.tsx), verbatim

import { useState } from "react";
import { CopilotSidebar, useAgentContext } from "@copilotkit/react-core/v2";

export default function Page() {
  const [userName, setUserName] = useState("Zephyrine Quill");

  // Sent to the agent with every run while this page is open.
  useAgentContext({ description: "The signed-in user's name", value: userName });

  return (
    <main>
      <label>
        Your name{" "}
        <input value={userName} onChange={(e) => setUserName(e.target.value)} />
      </label>
      <CopilotSidebar />
    </main>
  );
}

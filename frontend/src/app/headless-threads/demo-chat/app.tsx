"use client";

import { ThreadSidebar } from "./thread-sidebar"; // ADDED: the page shows ThreadSidebar in its own file

//#region app (https://docs.copilotkit.ai/google-adk-js/headless-threads, "Switch between threads", App.tsx)
import { CopilotChat } from "@copilotkit/react-core/v2";
import { useState } from "react";

function App() {
  const [activeThreadId, setActiveThreadId] = useState<string | undefined>();

  return (
    <div className="flex">
      <ThreadSidebar onSelectThread={setActiveThreadId} />
      <CopilotChat threadId={activeThreadId} />
    </div>
  );
}
//#endregion

export default App; // ADDED: the page never exports or mounts App

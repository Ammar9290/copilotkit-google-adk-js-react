"use client";

import { useState } from "react"; // ADDED: HARNESS
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: HARNESS

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import App from "./app";
import { PaginatedThreadSidebar } from "./thread-sidebar";

/**
 * https://docs.copilotkit.ai/google-adk-js/headless-threads
 * Runtime: the page's server.ts (agent registered as `default`, Intelligence, identifyUser) at
 * /api/copilotkit-headless-threads. The page's useThreads lists agent "default", so the provider
 * is the Quickstart's with runtimeUrl and agent changed to match that runtime.
 */

// ADDED: HARNESS: the pagination snippet with the same App layout around it
function PaginatedApp() {
  const [activeThreadId, setActiveThreadId] = useState<string | undefined>();
  return (
    <div className="flex">
      <PaginatedThreadSidebar onSelectThread={setActiveThreadId} />
      <CopilotChat threadId={activeThreadId} />
    </div>
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/headless-threads" subtitle="runtime: /api/copilotkit-headless-threads, agent: default">
      <CopilotKit
        runtimeUrl="/api/copilotkit-headless-threads" // CHANGED: this page's runtime route
        agent="default" // CHANGED: was "my_agent"; the page's runtime registers `default` and useThreads lists "default"
        useSingleEndpoint={false}
      >
        <DemoTabs
          tabs={[
            {
              id: "app",
              label: "ThreadSidebar + App",
              // ADDED: HARNESS: height + sidebar width so App's "flex" row fills the panel
              render: () => <div className="h-full [&>div]:h-full [&>div>div:first-child]:w-72 [&>div>div:first-child]:shrink-0 [&>div>div:first-child]:overflow-auto [&>div>div:first-child]:border-r [&>div>div:first-child]:p-3 [&>div>div:last-child]:flex-1"><App /></div>,
            },
            {
              id: "pagination",
              label: "Pagination (limit: 20)",
              render: () => <div className="h-full [&>div]:h-full [&>div>div:first-child]:w-72 [&>div>div:first-child]:shrink-0 [&>div>div:first-child]:overflow-auto [&>div>div:first-child]:border-r [&>div>div:first-child]:p-3 [&>div>div:last-child]:flex-1"><PaginatedApp /></div>,
            },
          ]}
        />
      </CopilotKit>
    </DemoFrame>
  );
}

"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";
import { usePathname } from "next/navigation"; // ADDED: HARNESS

import { rootInspectorEnabled } from "@/lib/inspector"; // ADDED: HARNESS

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); // ADDED: HARNESS
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit"
      agent="my_agent"
      useSingleEndpoint={false}
      // ADDED: HARNESS: one Inspector per page; off on demo routes whose doc code mounts its own provider
      enableInspector={rootInspectorEnabled(pathname)}
    >
      {children}
    </CopilotKit>
  );
}

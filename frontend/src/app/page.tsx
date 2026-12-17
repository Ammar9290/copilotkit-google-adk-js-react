import Link from "next/link";

import { Panel } from "@/components/ui";
import { DOCS_ROOT } from "@/lib/nav-config";

export default function Page() {
  return (
    <>
      <header className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-semibold tracking-tight">
          CopilotKit · Google ADK (JavaScript) + React
        </h1>
      </header>
      <Panel title="What this is">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A QA harness for{" "}
          <a href={DOCS_ROOT} target="_blank" rel="noreferrer" className="underline">
            {DOCS_ROOT}
          </a>
          . Each route implements one doc page verbatim; the ADK JS agent runs
          inside the Next.js Copilot Runtime (<code>/api/copilotkit</code>).
          Statuses: <Link href="/status" className="underline">/status</Link>{" "}
          (from <code>assignment.json</code>), defects: <code>FINDINGS.md</code>.
        </p>
      </Panel>
    </>
  );
}

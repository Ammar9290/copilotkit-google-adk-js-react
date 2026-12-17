"use client";

import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: HARNESS: a chat to talk to the agent

//#region imports ("Import the hook and Zod in the component that registers the tool")
import { useComponent } from "@copilotkit/react-core/v2";
import { z } from "zod";
//#endregion

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

import { BackgroundTool } from "../_doc/app/page";
import { barChartPropsSchema } from "../_doc/bar-chart";

/**
 * https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-based
 * Agent: the page's Agent (instruction names change_background), registered as `tool_based`
 * (copilotkit/groups/genui.ts).
 *
 * Tab "As published": everything the page gives: the agent, <BackgroundTool />, the bar-chart
 * Zod schema and the useComponent/z imports. The page never shows the useComponent(...) call nor
 * the BarChart component, so nothing registers a bar-chart component.
 *
 * Tab "harness: guessed useComponent": evidence only. A guessed useComponent call and a guessed
 * BarChart (both ADDED) to show what the page leaves out.
 */

void z; // ADDED: the page's import is otherwise unused (no useComponent call is given)

function AsPublished() {
  return (
    <>
      <BackgroundTool /> {/* "Render <BackgroundTool /> anywhere inside your CopilotKit provider." */}
      <CopilotChat agentId="tool_based" className="h-full" /> {/* ADDED: HARNESS: chat on the page's agent */}
    </>
  );
}

// ADDED: guessed component; the page says only "BarChart is your own React component" (Recharts in the demo)
function BarChart({ title, description, data }: { title?: string; description?: string; data?: { label: string; value: number }[] }) {
  const rows = data ?? [];
  const max = Math.max(1, ...rows.map((d) => d.value ?? 0));
  return (
    <article data-testid="bar-chart" className="my-2 rounded-xl border border-slate-200 p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-xs text-slate-500">{description}</p>
      <div className="mt-3 space-y-1">
        {rows.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0">{d.label}</span>
            <div className="h-3 rounded bg-indigo-500" style={{ width: `${(100 * (d.value ?? 0)) / max}%` }} />
            <span>{d.value}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

function GuessedUseComponent() {
  // ADDED: the call the page announces ("Pass the schema and your component to useComponent:") but never shows
  useComponent({
    name: "render_bar_chart",
    parameters: barChartPropsSchema,
    render: BarChart,
  });
  return null;
}

export default function Page() {
  return (
    <DemoFrame parentPath="/generative-ui/tool-based" subtitle="agent: tool_based">
      <DemoTabs
        tabs={[
          { id: "published", label: "As published", render: () => <AsPublished /> },
          {
            id: "guessed",
            label: "harness: guessed useComponent",
            render: () => (
              <>
                <BackgroundTool />
                <GuessedUseComponent />
                <CopilotChat agentId="tool_based" className="h-full" />
              </>
            ),
          },
        ]}
      />
    </DemoFrame>
  );
}

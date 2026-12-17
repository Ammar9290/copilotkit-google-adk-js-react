"use client";

/**
 * ADDED: HARNESS stand-in for Chrome's WebMCP (`document.modelContext`) and its Model Context Tool
 * Inspector. The probe's headless Chromium has no WebMCP, and without it CopilotKit silently skips
 * registration. This installs a minimal `document.modelContext.registerTool(tool, { signal })` only
 * when the browser has none, records what CopilotKit registers, and lets the viewer call a tool the
 * way the inspector does (page step 3: "Call it with { "status": "open" }"). Not part of the doc.
 */

import { useEffect, useState, useSyncExternalStore } from "react";

type ModelContextTool = {
  name: string;
  description: string;
  inputSchema?: unknown;
  annotations?: unknown;
  execute: (args: unknown, options?: { signal?: AbortSignal }) => Promise<unknown>;
};

const tools = new Map<string, ModelContextTool>();
const listeners = new Set<() => void>();
let snapshot: ModelContextTool[] = [];
const emit = () => {
  snapshot = [...tools.values()];
  listeners.forEach((l) => l());
};

export const nativeWebMCP = typeof document !== "undefined" && "modelContext" in document;

if (typeof document !== "undefined" && !nativeWebMCP) {
  (document as unknown as { modelContext: unknown }).modelContext = {
    async registerTool(tool: ModelContextTool, opts?: { signal?: AbortSignal }) {
      if (tools.has(tool.name)) throw new Error(`duplicate tool name ${tool.name}`);
      tools.set(tool.name, tool);
      emit();
      opts?.signal?.addEventListener("abort", () => {
        tools.delete(tool.name);
        emit();
      });
    },
  };
}

export function ModelContextInspector() {
  const list = useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => snapshot,
    () => snapshot,
  );
  const [result, setResult] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const call = async (t: ModelContextTool) => {
    const out = await t.execute({ status: "open" });
    setResult(`${t.name}({ "status": "open" }) → ${typeof out === "string" ? out : JSON.stringify(out)}`);
  };

  return (
    <div data-testid="webmcp-inspector" className="space-y-2 p-4 text-xs text-slate-700">
      <p className="font-semibold uppercase tracking-wide text-slate-500">
        HARNESS: WebMCP model context {mounted ? (nativeWebMCP ? "(native)" : "(stand-in: this browser has no document.modelContext)") : ""}
      </p>
      <p>Registered tools: {list.length === 0 ? "none" : ""}</p>
      <ul className="space-y-2">
        {list.map((t) => (
          <li key={t.name} className="rounded border border-slate-200 p-2">
            <p className="font-mono font-semibold">{t.name}</p>
            <p>{t.description}</p>
            <pre className="mt-1 whitespace-pre-wrap text-[10px] text-slate-500">inputSchema: {JSON.stringify(t.inputSchema)}</pre>
            <button type="button" className="mt-1 rounded border px-2 py-1" onClick={() => void call(t)}>
              Call {t.name} {"{ \"status\": \"open\" }"}
            </button>
          </li>
        ))}
      </ul>
      {result && <pre data-testid="webmcp-result" className="whitespace-pre-wrap rounded bg-emerald-50 p-2 text-emerald-800">{result}</pre>}
    </div>
  );
}

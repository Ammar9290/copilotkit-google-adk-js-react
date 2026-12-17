/**
 * ADDED: HARNESS. The agent id a Components and surfaces demo's provider uses: the Quickstart's
 * `my_agent` (what a reader with CopilotKit already running has), or another registered id given
 * as `?agent=<id>` (evidence runs, e.g. `my_agent_ctx`, copilotkit/groups/genui-declarative.ts).
 */
export function harnessAgent(): string {
  if (typeof window === "undefined") return "my_agent";
  return new URLSearchParams(window.location.search).get("agent") ?? "my_agent";
}

import DocPage from "../_doc/app/page";

/**
 * https://docs.copilotkit.ai/google-adk-js/shared-state/rendering-in-app
 * The page's app/page.tsx as published (../_doc/app/page.tsx): its own <CopilotKit runtimeUrl="/api/copilotkit">
 * with no agent, so Canvas's useAgent() asks for "default". The Quickstart registers only `my_agent`.
 * ../harness is the same Canvas + CopilotSidebar under the Quickstart's root provider (agent="my_agent").
 */
export default function Page() {
  return <DocPage />;
}

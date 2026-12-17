"use client";
// https://docs.copilotkit.ai/google-adk-js/shared-state, "Writing agent state": the snippet is a bare
// fragment (no component, `agent` / `newLanguage` never defined). The wrapper is ADDED; the doc's
// lines are verbatim: its first line (a hook) at the component's top level, the rest in the handler.

import { useAgent, useCopilotKit } from "@copilotkit/react-core/v2"; // ADDED: the fragment uses useCopilotKit and imports nothing

export function LanguageSwitch() { // ADDED
  const { agent } = useAgent(); // ADDED: the fragment's `agent`
  //#region writing-agent-state (line 1)
  const { copilotkit } = useCopilotKit();
  //#endregion

  const switchTo = async (newLanguage: string) => { // ADDED: the fragment's `newLanguage`
    //#region writing-agent-state (rest)
    agent.setState({ language: newLanguage });
    agent.addMessage({
      id: crypto.randomUUID(),
      role: "user",
      content: `the language has been updated to ${newLanguage}`,
    });
    await copilotkit.runAgent({ agent });
    //#endregion
  };
  return <button onClick={() => void switchTo("French")}>Switch language to French</button>; // ADDED
}

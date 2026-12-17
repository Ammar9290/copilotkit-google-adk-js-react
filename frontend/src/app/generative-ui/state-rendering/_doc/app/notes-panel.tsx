"use client";
// https://docs.copilotkit.ai/google-adk-js/generative-ui/state-rendering, "Read and write the state in your UI" (app/notes-panel.tsx), verbatim

import { useAgent } from "@copilotkit/react-core/v2";

export function NotesPanel() {
  const { agent } = useAgent();
  const notes = (agent.state?.notes as string[] | undefined) ?? [];

  return (
    <div>
      <button
        onClick={() =>
          agent.setState({ ...agent.state, preferences: { tone: "playful" } })
        }
      >
        Make it playful
      </button>
      <ul>
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

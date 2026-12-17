"use client";
// https://docs.copilotkit.ai/google-adk-js/multi-agent/subagents, "Render the delegation log" (app/delegation-log.tsx), verbatim

import { UseAgentUpdate, useAgent } from "@copilotkit/react-core/v2";

type Delegation = { id: string; agent: string; task: string; result: string };

export function DelegationLog() {
  const { agent } = useAgent({
    updates: [UseAgentUpdate.OnStateChanged, UseAgentUpdate.OnRunStatusChanged],
  });
  const delegations = (agent.state?.delegations as Delegation[] | undefined) ?? [];

  return (
    <ol>
      {delegations.map((d) => (
        <li key={d.id}>
          <strong>{d.agent}</strong>: {d.task}
          <p>{d.result}</p>
        </li>
      ))}
    </ol>
  );
}

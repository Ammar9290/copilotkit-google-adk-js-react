"use client"; // ADDED: hooks (the snippet is a bare component)
// https://docs.copilotkit.ai/google-adk-js/human-in-the-loop/headless, "Use useInterrupt without the chat", verbatim

import { useAgent, useCopilotKit, useInterrupt } from "@copilotkit/react-core/v2"; // ADDED: the snippet uses these and imports nothing

const SLOTS = [
  { iso: "2026-11-03T15:00:00Z", label: "Tue 3 PM" },
  { iso: "2026-11-04T10:00:00Z", label: "Wed 10 AM" },
];

export function HeadlessInterruptPanel() { // CHANGED: `export` so the demo can mount it
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId: "interrupt-headless" });

  const kickOff = (prompt: string) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });
    void copilotkit.runAgent({ agent });
  };

  const interruptElement = useInterrupt({
    agentId: "interrupt-headless",
    renderInChat: false,
    render: ({ interrupt, resolve, cancel }) => (
      <div>
        <p>Pick a slot for {interrupt?.message ?? "a call"}:</p>
        {SLOTS.map((s) => (
          <button key={s.iso} onClick={() => resolve({ chosen_time: s.iso, chosen_label: s.label })}>
            {s.label}
          </button>
        ))}
        <button onClick={() => cancel()}>Cancel</button>
      </div>
    ),
  });

  if (interruptElement) {
    return interruptElement;
  }

  return <button onClick={() => kickOff("Book a call with sales.")}>Book call</button>;
}

//#region raw (https://docs.copilotkit.ai/google-adk-js/human-in-the-loop/headless, "Subscribe to the interrupt yourself")
// The page never shows `useHeadlessInterrupt` ("built on the useHeadlessInterrupt hook from the
// snippet": no such snippet on the ADK JS page, live page checked 2026-12-18). Kept verbatim.
declare function useHeadlessInterrupt(agentId: string): any; // ADDED: type-only so the file type-checks; no implementation (the page gives none)

// SLOTS is the list from the previous sample.
export function HeadlessInterruptPanelRaw() { // CHANGED: `export` so the demo can mount it (?panel=raw)
  const { copilotkit } = useCopilotKit();
  const { agent } = useAgent({ agentId: "interrupt-headless" });
  const { pending, resolve } = useHeadlessInterrupt("interrupt-headless");

  const kickOff = (prompt: string) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });
    void copilotkit.runAgent({ agent });
  };

  if (pending) {
    return (
      <div>
        <p>Pick a slot for {pending.value.topic ?? "a call"}:</p>
        {SLOTS.map((s) => (
          <button key={s.iso} onClick={() => resolve({ chosen_time: s.iso, chosen_label: s.label })}>
            {s.label}
          </button>
        ))}
        <button onClick={() => resolve({ cancelled: true })}>Cancel</button>
      </div>
    );
  }

  return <button onClick={() => kickOff("Book a call with sales.")}>Book call</button>;
}
//#endregion

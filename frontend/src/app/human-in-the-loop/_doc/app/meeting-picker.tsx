"use client";
// https://docs.copilotkit.ai/google-adk-js/human-in-the-loop, "Handle the interrupt in your frontend" (app/page.tsx), verbatim
// (same code on /human-in-the-loop/useInterrupt)

import { useInterrupt } from "@copilotkit/react-core/v2";

const SLOTS = [
  { iso: "2026-12-08T15:00:00Z", label: "Tue 3 PM" },
  { iso: "2026-12-09T10:00:00Z", label: "Wed 10 AM" },
];

export function MeetingPicker() {
  useInterrupt({
    render: ({ interrupt, resolve, cancel }) => (
      <div>
        <p>{interrupt?.message}</p>
        {SLOTS.map((slot) => (
          <button
            key={slot.iso}
            onClick={() => resolve({ chosen_time: slot.iso, chosen_label: slot.label })}
          >
            {slot.label}
          </button>
        ))}
        <button onClick={() => cancel()}>Cancel</button>
      </div>
    ),
  });
  return null;
}

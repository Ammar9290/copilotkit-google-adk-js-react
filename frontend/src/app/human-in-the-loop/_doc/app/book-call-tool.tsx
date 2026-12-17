"use client";
// https://docs.copilotkit.ai/google-adk-js/human-in-the-loop, "Let the model ask the user (useHumanInTheLoop)" (app/page.tsx), verbatim
// (same code on /human-in-the-loop/useInterrupt)

import { z } from "zod";
import { useHumanInTheLoop } from "@copilotkit/react-core/v2";

// `result` is what `respond` sent, as a JSON string. If the run stopped
// before the user answered, it can be an error message instead.
function chosenLabel(result: string): string | undefined {
  try {
    return JSON.parse(result).chosen_label;
  } catch {
    return undefined;
  }
}

export function BookCallTool() {
  useHumanInTheLoop({
    name: "book_call",
    description: "Ask the user to pick a time for a call.",
    parameters: z.object({
      topic: z.string().describe("What the call is about"),
    }),
    render: ({ args, status, result, respond }) => {
      if (status === "complete") {
        const label = chosenLabel(result);
        return <p>{label ? `Call booked for ${label}.` : "No call booked."}</p>;
      }
      return (
        <div>
          <p>Pick a time for {args.topic ?? "the call"}:</p>
          <button onClick={() => respond?.({ chosen_label: "Tue 3 PM" })}>Tue 3 PM</button>
          <button onClick={() => respond?.({ cancelled: true })}>None of these work</button>
        </div>
      );
    },
  });
  return null;
}

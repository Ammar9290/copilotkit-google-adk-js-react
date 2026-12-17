"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/headless-ui
 *
 * Banner: "Not available for ADK JS yet." The page shows NO code at all: the
 * "Minimal example" and "Complete example" sections are two more "Not available
 * for ADK JS yet" banners (headless-simple / headless-complete demos) and
 * headings with prose. The only concrete API it gives is the three hook names
 * and their one-line descriptions:
 *
 *   useAgent({ agentId })   -> messages, isRunning
 *   useCopilotKit()         -> runAgent({ agent })
 *   useRenderToolCall()     -> renders a registered tool call
 *
 * EVERYTHING in this file is ADDED (harness-written from those descriptions),
 * so the route exists and can be probed. Nothing here is doc code.
 */

import { useState } from "react"; // ADDED
import { useAgent, useCopilotKit, useRenderToolCall } from "@copilotkit/react-core/v2"; // ADDED: the three hooks the page names

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

// ADDED: a hand-rolled message list + composer from the hook descriptions
function HeadlessChat() {
  const { agent } = useAgent({ agentId: "my_agent" });
  const { copilotkit } = useCopilotKit();
  const renderToolCall = useRenderToolCall();
  const [text, setText] = useState("");

  const send = async () => {
    const content = text.trim();
    if (!content || agent.isRunning) return;
    setText("");
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content });
    await copilotkit.runAgent({ agent });
  };

  const toolResults = new Map(
    agent.messages.filter((m) => m.role === "tool").map((m) => [(m as { toolCallId: string }).toolCallId, m]),
  );

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-6">
        {agent.messages.map((m) => {
          if (m.role === "user")
            return (
              <div key={m.id} className="ml-auto w-fit max-w-[70%] rounded-2xl bg-indigo-600 px-4 py-2 text-white">
                {typeof m.content === "string" ? m.content : null}
              </div>
            );
          if (m.role === "assistant")
            return (
              <div key={m.id} data-message-role="assistant" className="w-fit max-w-[70%] rounded-2xl bg-slate-100 px-4 py-2">
                {typeof m.content === "string" ? m.content : null}
                {m.toolCalls?.map((tc) => (
                  <div key={tc.id}>{renderToolCall({ toolCall: tc, toolMessage: toolResults.get(tc.id) as never })}</div>
                ))}
              </div>
            );
          return null;
        })}
        {agent.isRunning && <div className="animate-pulse text-sm text-slate-400">Thinking...</div>}
      </div>
      <div className="flex gap-2 border-t border-slate-200 p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          rows={1}
          placeholder="Type a message (headless composer)"
          className="flex-1 resize-none rounded-lg border border-slate-300 px-3 py-2"
        />
        <button onClick={() => void send()} className="rounded-lg bg-indigo-600 px-4 text-white">
          Send
        </button>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/headless-ui" subtitle="agent: my_agent (all code harness-written)">
      <HeadlessChat />
    </DemoFrame>
  );
}

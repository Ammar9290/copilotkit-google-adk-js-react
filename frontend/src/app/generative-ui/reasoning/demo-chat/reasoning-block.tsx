"use client";

/**
 * ADDED (whole file): https://docs.copilotkit.ai/google-adk-js/generative-ui/reasoning
 * has a `reasoning-block.tsx` tab, but it is EMPTY on the ADK JS page (live page
 * checked 2026-12-17). This stand-in follows the props the page lists:
 * `message` (`message.content` holds the streaming text), `messages`,
 * `isRunning`, `isLatest`.
 */
import type { CopilotChatReasoningMessage } from "@copilotkit/react-core/v2";

export function ReasoningBlock(props: React.ComponentProps<typeof CopilotChatReasoningMessage>) {
  const { message, isRunning } = props as typeof props & { isRunning?: boolean };
  return (
    <div data-testid="reasoning-block" className="my-2 rounded-lg border border-violet-300 bg-violet-50 p-3 text-sm">
      <span className="mb-1 inline-block rounded bg-violet-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
        reasoning {isRunning ? "(thinking...)" : ""}
      </span>
      <p className="whitespace-pre-wrap font-mono text-xs text-violet-900">{message.content}</p>
    </div>
  );
}

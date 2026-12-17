"use client";

import {
  CopilotChat,
  CopilotChatMessageView,
  CopilotChatToolCallsView,
  type CopilotChatMessageViewProps,
  type CopilotChatToolCallsViewProps,
  type CopilotChatUserMessage, // ADDED: type for the harness's CustomUserMessage
} from "@copilotkit/react-core/v2";


/**
 * https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/slots
 *
 * Banner: "Not available for ADK JS yet." The three demo sections ("Welcome
 * screen slot", "Assistant message slot", "Disclaimer slot") have prose but no
 * code on the ADK JS page. Every generic snippet the page gives is one tab here.
 * Each snippet defines `function Chat()`; renamed per tab (CHANGED) so they can
 * share a file.
 */

//#region tailwind (Tailwind Classes)
export function Chat() {
  return (
    <CopilotChat
      messageView="bg-gray-50 dark:bg-gray-900 p-4"
      input="border-2 border-blue-400 rounded-xl"
    />
  );
}
//#endregion

// ADDED: wrapper + export so the harness tab can mount the snippet
export function PropsOverrideChat() {
  return (
    //#region props-override (Props Override)
    <CopilotChat
      messageView={{
        className: "my-custom-messages",
        "data-testid": "message-view",
      }}
      input={{ autoFocus: true }}
    />
    //#endregion
  );
}

//#region custom-component (Custom Components)
const CustomMessageView = ({ messages, isRunning }: CopilotChatMessageViewProps) => (
  <div className="space-y-4 p-6">
    {messages?.map((msg) => (
      <div key={msg.id} className={msg.role === "user" ? "text-right" : "text-left"}>
        {typeof msg.content === "string" ? msg.content : null}
      </div>
    ))}
    {isRunning && <div className="animate-pulse">Thinking...</div>}
  </div>
);

export function CustomComponentChat() { // CHANGED: page's name is `Chat`
  return <CopilotChat messageView={CustomMessageView as typeof CopilotChatMessageView} />;
}
//#endregion

// ADDED: `CustomToolbar`, `CustomCopyButton`, `CustomUserMessage` are used by "Two levels deep" but never defined on the page
const CustomToolbar = ({ children }: { children?: React.ReactNode }) => (
  <div className="mt-1 flex items-center gap-2 rounded border border-amber-300 bg-amber-50 px-2 py-1 text-xs">
    <span className="font-bold text-amber-700">toolbar slot</span>
    {children}
  </div>
);
const CustomCopyButton = ({ onClick }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button onClick={onClick} className="rounded bg-amber-600 px-2 text-white">copy (slot)</button>
);
const CustomUserMessage = (({ message }: { message?: { content?: unknown } }) => (
  <div className="my-2 ml-auto w-fit rounded-lg bg-emerald-600 px-3 py-2 text-white">
    {typeof message?.content === "string" ? message.content : ""} <span className="text-[10px] opacity-80">(userMessage slot)</span>
  </div>
)) as unknown as typeof CopilotChatUserMessage;

// ADDED: wrapper + export so the harness tab can mount the snippet
export function TwoLevelsChat() {
  return (
    //#region two-levels (Nested Slots: Two levels deep)
    <CopilotChat
      messageView={{
        assistantMessage: {
          toolbar: CustomToolbar,
          copyButton: CustomCopyButton,
        },
        userMessage: CustomUserMessage,
      }}
    />
    //#endregion
  );
}

// ADDED: wrapper + export so the harness tab can mount the snippet
export function OneButtonChat() {
  return (
    //#region one-button (One toolbar button)
    <CopilotChat
      messageView={{
        assistantMessage: {
          copyButton: ({ onClick }) => (
            <button onClick={onClick}>Copy</button>
          ),
        },
      }}
    />
    //#endregion
  );
}

//#region tool-calls (Tool calls)
const CustomToolCallsView = (props: CopilotChatToolCallsViewProps) => (
  <div className="rounded-lg border border-dashed p-2">
    <CopilotChatToolCallsView {...props} />
  </div>
);

export function ToolCallsChat() { // CHANGED: page's name is `Chat`
  return (
    <CopilotChat
      messageView={{
        assistantMessage: { toolCallsView: CustomToolCallsView },
      }}
    />
  );
}
//#endregion

// ADDED: wrapper + export so the harness tab can mount the snippet
export function LabelsChat() {
  return (
    //#region labels (Labels)
    <CopilotChat
      labels={{
        chatInputPlaceholder: "Ask your agent anything...",
        welcomeMessageText: "How can I help you today?",
        chatDisclaimerText: "AI responses may be inaccurate.",
      }}
    />
    //#endregion
  );
}

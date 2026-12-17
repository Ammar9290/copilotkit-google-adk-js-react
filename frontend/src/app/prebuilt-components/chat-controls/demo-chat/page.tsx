"use client";

import { useState } from "react";
import {
  CopilotChat,
  CopilotChatConfigurationProvider, // ADDED: named in the page's callout; used by the "Context (shared provider)" tab
  CopilotPopup, // ADDED: host for the context tabs
  CopilotSidebar,
  useCopilotChatConfiguration,
} from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS
import { DemoTabs } from "@/components/demo-tabs"; // ADDED: HARNESS

/**
 * https://docs.copilotkit.ai/google-adk-js/prebuilt-components/chat-controls
 * One tab per section of the page. Code between #region markers is the page's.
 */

//#region controlled (Control the open state from your own UI)
function Layout() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <nav>
        <button onClick={() => setChatOpen(true)}>Ask the assistant</button>
      </nav>

      <CopilotSidebar open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}
//#endregion

//#region open-chat-button (Programmatically open or close the chat)
function OpenChatButton() {
  const config = useCopilotChatConfiguration();

  // setModalOpen is only present when a provider in the tree owns modal state
  // (the prebuilt CopilotPopup / CopilotSidebar create it for you).
  if (!config?.setModalOpen) return null;

  return (
    <button onClick={() => config.setModalOpen(true)}>
      Ask the assistant
    </button>
  );
}
//#endregion

// ADDED: the page's "To toggle" snippet is a bare <button>; wrapped in a component that reads `config` the same way
function ToggleChatButton() {
  const config = useCopilotChatConfiguration(); // ADDED
  if (!config?.setModalOpen) return null; // ADDED: same guard as OpenChatButton
  return (
    //#region toggle
    <button onClick={() => config.setModalOpen(!config.isModalOpen)}>
      {config.isModalOpen ? "Close chat" : "Open chat"}
    </button>
    //#endregion
  );
}

function FeedbackDemo() {
  // ADDED: `analytics` is never defined on the page; a stand-in that lists each call on screen
  const [events, setEvents] = useState<string[]>([]);
  const analytics = {
    track: (name: string, props: { messageId: string; value: string }) =>
      setEvents((e) => [...e, `${name}: ${props.value} (${props.messageId})`]),
  };

  return (
    <div className="grid h-full grid-cols-[1fr_300px]">
      <div className="min-h-0">
        {/* #region feedback (Capture message feedback) */}
        <CopilotChat
          className="h-full" // ADDED: HARNESS: fill the panel
          messageView={{
            assistantMessage: {
              onThumbsUp: (message) => {
                analytics.track("feedback", { messageId: message.id, value: "up" });
              },
              onThumbsDown: (message) => {
                analytics.track("feedback", { messageId: message.id, value: "down" });
              },
            },
          }}
        />
        {/* #endregion */}
      </div>
      {/* ADDED: HARNESS: what analytics.track received */}
      <aside className="border-l border-slate-200 p-4 text-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">analytics.track(...)</p>
        {events.length === 0 ? (
          <p className="mt-2 text-slate-400">Send a message, then press a thumb under the reply.</p>
        ) : (
          <ul className="mt-2 space-y-1 font-mono text-xs">
            {events.map((e, i) => (
              <li key={i} data-testid="feedback-event">{e}</li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}

export default function Page() {
  return (
    <DemoFrame parentPath="/prebuilt-components/chat-controls" subtitle="agent: my_agent">
      <DemoTabs
        tabs={[
          { id: "controlled", label: "open + onOpenChange", render: () => <div className="p-4"><Layout /></div> },
          {
            id: "context",
            label: "Context (next to the popup)",
            render: () => (
              // ADDED: HARNESS: OpenChatButton placed "anywhere inside the provider", as the prose says
              <div className="space-y-3 p-4">
                <p className="text-sm text-slate-500">OpenChatButton and the toggle render next to a closed popup. If no button shows, `setModalOpen` was not set.</p>
                <div data-testid="open-chat-button-slot" className="flex gap-3">
                  <OpenChatButton />
                  <ToggleChatButton />
                </div>
                <CopilotPopup defaultOpen={false} />
              </div>
            ),
          },
          {
            id: "context-provider",
            label: "Context (shared provider)",
            render: () => (
              // ADDED: the callout's fix: one CopilotChatConfigurationProvider around the button and the chat
              <CopilotChatConfigurationProvider isModalDefaultOpen={false}>
                <div className="space-y-3 p-4">
                  <div data-testid="open-chat-button-slot" className="flex gap-3">
                    <OpenChatButton />
                    <ToggleChatButton />
                  </div>
                  <CopilotPopup />
                </div>
              </CopilotChatConfigurationProvider>
            ),
          },
          {
            id: "default-open",
            label: "defaultOpen={false}",
            render: () => (
              <div className="p-4">
                {/* #region default-open */}
                <CopilotSidebar defaultOpen={false} />
                {/* #endregion */}
              </div>
            ),
          },
          { id: "feedback", label: "Feedback (thumbs)", render: () => <FeedbackDemo /> },
        ]}
      />
    </DemoFrame>
  );
}

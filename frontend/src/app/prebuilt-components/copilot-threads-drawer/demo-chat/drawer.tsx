"use client";

import { useState } from "react"; // ADDED: ControlledChat uses useState; the page's fragment has no imports
import {
  CopilotKitProvider,
  CopilotChatConfigurationProvider,
  CopilotChat,
  CopilotSidebar,
  CopilotThreadsDrawer,
  useCopilotChatConfiguration,
} from "@copilotkit/react-core/v2"; // CHANGED: the page's three snippets each import from here; merged into one import
import "@copilotkit/react-core/v2/styles.css";

/**
 * https://docs.copilotkit.ai/google-adk-js/prebuilt-components/copilot-threads-drawer
 * One export per snippet. Each snippet's `export default function Page()` is renamed (CHANGED)
 * so they can share a file. Code between #region markers is the page's.
 */

//#region setup (Set up the Threads Drawer, app/page.tsx)
export function SetupPage() { // CHANGED: was `export default function Page()`
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit">
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <CopilotChat />
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
//#endregion

// ADDED: the page uses <YourMainContent /> without defining it
function YourMainContent() {
  return <div style={{ padding: 24 }}>Your main content</div>;
}

//#region sidebar (Use the Drawer with a sidebar chat, app/page.tsx)
export function SidebarPage() { // CHANGED: was `export default function Page()`
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit">
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <main style={{ flex: 1 }}>
            <YourMainContent />
            <CopilotSidebar defaultOpen={true} />
          </main>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
//#endregion

//#region new-conversation-button (Add your own "New conversation" button, app/page.tsx)
function NewConversationButton() {
  const configuration = useCopilotChatConfiguration();

  return (
    <button
      type="button"
      onClick={() => configuration?.startNewThread()}
    >
      New conversation
    </button>
  );
}

export function NewButtonPage() { // CHANGED: was `export default function Page()`
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit">
      <CopilotChatConfigurationProvider>
        <div style={{ display: "flex", height: "100dvh" }}>
          <CopilotThreadsDrawer />
          <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <header>
              <NewConversationButton />
            </header>
            <CopilotChat />
          </main>
        </div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
//#endregion

//#region controlled (To control the thread)
function ControlledChat() {
  const [threadId, setThreadId] = useState(() => crypto.randomUUID());
  const startNew = () => setThreadId(crypto.randomUUID());

  return (
    <CopilotChatConfigurationProvider threadId={threadId}>
      <CopilotThreadsDrawer
        onThreadSelect={(id) => setThreadId(id)}
        onNewThread={startNew}
      />
      <button type="button" onClick={startNew}>
        New conversation
      </button>
      <CopilotChat />
    </CopilotChatConfigurationProvider>
  );
}
//#endregion

// ADDED: the fragment is never mounted; the setup snippet's provider and layout around it
export function ControlledPage() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit">
      <div style={{ display: "flex", height: "100dvh" }}>
        <ControlledChat />
      </div>
    </CopilotKitProvider>
  );
}

"use client";

import { CopilotChat } from "@copilotkit/react-core/v2";

import { DemoFrame } from "@/components/demo-frame"; // ADDED: HARNESS

import "./globals.css"; // CHANGED: the page's blocks are titled globals.css; kept next to the demo so they stay scoped to this route

/**
 * https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/css
 *
 * Banner: "Not available for ADK JS yet." The page's demo snippets ("Scoping
 * the theme", the `[data-copilotkit]` overrides of the demo, the user-message
 * block of `theme.css`) are not shown on the ADK JS page. What it does give:
 * the generic CSS blocks (all in ./globals.css) and the `labels` example.
 *
 * One chat, inside the page's `.my-chat` scope, carries all of them: the
 * `--primary: #222222` override, the class overrides (#007AFF user bubble,
 * 2rem message padding, Arial) and the labels.
 *
 * Not built: `CopilotKitCSSProperties` (imports `@copilotkit/react-ui`, the v1
 * package the page itself marks v1 only) and "Custom Icons" (the page says
 * v2 components have no `icons` prop).
 */
export default function Page() {
  return (
    <DemoFrame parentPath="/custom-look-and-feel/css" subtitle="agent: my_agent">
      {/* ADDED: the page's `.my-chat` scope wrapper (named in its v2 --primary rule) */}
      <div className="my-chat h-full">
        {/* #region labels (Custom Labels) */}
        <CopilotChat
          className="h-full" // ADDED: HARNESS: fill the panel
          labels={{
            welcomeMessageText: "Hello! How can I help you today?",
            modalHeaderTitle: "My Copilot",
            chatInputPlaceholder: "Ask me anything!",
          }}
        />
        {/* #endregion */}
      </div>
    </DemoFrame>
  );
}

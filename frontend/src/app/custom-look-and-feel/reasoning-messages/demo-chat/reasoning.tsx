"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/reasoning-messages
 * The page's snippets, verbatim between #region markers. The "Default Behavior"
 * sample and the "Fully Custom Reasoning Message" (`ReasoningBlock`) code are
 * "Not available for ADK JS yet" banners / empty on the ADK JS page.
 */

//#region custom-header (Custom Header)
import { CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

function CustomHeader({
  isOpen,
  label,
  hasContent,
  isStreaming,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isOpen?: boolean;
  label?: string;
  hasContent?: boolean;
  isStreaming?: boolean;
}) {
  return (
    <button
      className="flex w-full items-center gap-2 px-3 py-2 text-sm font-medium"
      {...props}
    >
      {isStreaming ? "🧠" : "💡"}
      <span>{label}</span>
      {hasContent && (
        <span className="ml-auto text-xs">{isOpen ? "Hide" : "Show"}</span>
      )}
    </button>
  );
}

// ADDED: wrapper + export so the harness tab can mount the snippet
export function HeaderChat({ agentId }: { agentId?: string } /* ADDED: harness tab picks the agent */) {
  return (
<CopilotChat
  agentId={agentId} // ADDED
  messageView={{
    reasoningMessage: { header: CustomHeader },
  }}
/>
  ); // ADDED
}
//#endregion

//#region custom-content (Custom Content)
function CustomContent({
  isStreaming,
  hasContent,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  isStreaming?: boolean;
  hasContent?: boolean;
}) {
  if (!hasContent && !isStreaming) return null;

  return (
    <div className="px-4 pb-3 text-sm text-gray-500 font-mono" {...props}>
      {children}
      {isStreaming && <span className="animate-pulse ml-1">▊</span>}
    </div>
  );
}

// ADDED: wrapper + export so the harness tab can mount the snippet
export function ContentChat({ agentId }: { agentId?: string } /* ADDED */) {
  return (
<CopilotChat
  agentId={agentId} // ADDED
  messageView={{
    reasoningMessage: { contentView: CustomContent },
  }}
/>
  ); // ADDED
}
//#endregion

// ADDED: wrapper + export so the harness tab can mount the snippet
export function HeaderAndContentChat({ agentId }: { agentId?: string } /* ADDED */) {
  return (
    //#region slot-props (Customizing the Reasoning Message)
    <CopilotChat
      agentId={agentId} // ADDED
      messageView={{
        reasoningMessage: {
          header: CustomHeader,
          contentView: CustomContent,
        },
      }}
    />
    //#endregion
  );
}

//#region render-prop (Render-Prop Children)
import {
  CopilotChatReasoningMessage,
} from "@copilotkit/react-core/v2";

function MyReasoningLayout(props: React.ComponentProps<typeof CopilotChatReasoningMessage>) {
  return (
    <CopilotChatReasoningMessage {...props}>
      {({ header, toggle }) => (
        <div className="rounded-lg border bg-yellow-50 my-2">
          {header}
          {toggle}
        </div>
      )}
    </CopilotChatReasoningMessage>
  );
}

// ADDED: wrapper + export so the harness tab can mount the snippet
export function RenderPropChat({ agentId }: { agentId?: string } /* ADDED */) {
  return (
<CopilotChat
  agentId={agentId} // ADDED
  messageView={{
    reasoningMessage: MyReasoningLayout as typeof CopilotChatReasoningMessage,
  }}
/>
  ); // ADDED
}
//#endregion

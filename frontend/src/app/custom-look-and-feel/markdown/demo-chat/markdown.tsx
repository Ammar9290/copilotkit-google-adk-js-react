"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/custom-look-and-feel/markdown
 * The page's snippets, verbatim between #region markers.
 */

//#region restyle-tags (Restyle individual HTML tags)
import { CopilotChat } from "@copilotkit/react-core/v2";

export function Chat() {
  return (
    <CopilotChat
      messageView={{
        assistantMessage: {
          markdownRenderer: {
            components: {
              a: ({ node, children, ...props }) => (
                <a {...props} className="my-link">
                  {children}
                </a>
              ),
              h2: ({ node, children, ...props }) => (
                <h2 {...props} className="my-heading">
                  {children}
                </h2>
              ),
            },
          },
        },
      }}
    />
  );
}
//#endregion

// ADDED: wrapper + export so the harness tab can mount the snippet
export function ClassStringChat() {
  return (
    //#region class-string (Restyle the whole markdown block)
    <CopilotChat
      messageView={{
        assistantMessage: { markdownRenderer: "text-sm leading-7" },
      }}
    />
    //#endregion
  );
}

//#region replace-renderer (Replace the renderer)
const PlainText = ({ content }: { content: string }) => (
  <pre className="whitespace-pre-wrap">{content}</pre>
);

// ADDED: wrapper + export so the harness tab can mount the snippet
export function PlainTextChat() {
  return (
<CopilotChat
  messageView={{ assistantMessage: { markdownRenderer: PlainText } }}
/>
  ); // ADDED: wrapper close
}
//#endregion

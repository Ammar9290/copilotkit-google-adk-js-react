// https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render
// "chat.tsx", verbatim (a JSX fragment: no imports, no component around it).
<CopilotChat
  messageView={{
    assistantMessage:
      JsonRenderAssistantMessage as unknown as typeof CopilotChatAssistantMessage,
  }}
/>

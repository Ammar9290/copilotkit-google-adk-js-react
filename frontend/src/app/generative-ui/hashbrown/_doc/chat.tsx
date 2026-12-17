// https://docs.copilotkit.ai/google-adk-js/generative-ui/hashbrown
// "chat.tsx", verbatim (a JSX fragment: no imports, no component around it). `HashBrownRenderMessage`
// and the `HashBrownDashboard` provider of step 1 are never shown on the ADK JS page
// (banner: "Not available for ADK JS yet").
<CopilotChat
  messageView={{
    assistantMessage:
      HashBrownRenderMessage as unknown as typeof CopilotChatAssistantMessage,
  }}
/>

// https://docs.copilotkit.ai/google-adk-js/generative-ui/json-render
// "json-render-renderer.tsx (excerpt)", verbatim. The page shows no imports, and `parseSpec`,
// `registry` (registry.tsx) and the catalog (catalog.ts) are never shown: "Copy catalog.ts and
// registry.tsx" / "Copy json-render-renderer.tsx" point at files the ADK JS page does not contain
// (banner: "Not available for ADK JS yet"). Not mounted in the demo: it cannot compile as given.
export function JsonRenderAssistantMessage(
  props: CopilotChatAssistantMessageProps,
) {
  const content =
    typeof props.message.content === "string" ? props.message.content : "";
  const spec = useMemo(() => parseSpec(content), [content]);

  if (!spec) return <CopilotChatAssistantMessage {...props} />;

  return (
    <JSONUIProvider registry={registry}>
      <Renderer
        spec={spec as unknown as Parameters<typeof Renderer>[0]["spec"]}
        registry={registry}
      />
    </JSONUIProvider>
  );
}

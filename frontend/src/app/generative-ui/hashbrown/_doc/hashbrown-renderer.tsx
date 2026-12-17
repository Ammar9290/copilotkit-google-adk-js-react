// https://docs.copilotkit.ai/google-adk-js/generative-ui/hashbrown
// "hashbrown-renderer.tsx (excerpt)", verbatim: three lines from inside a component the page never
// shows (`content`, `kit` and the UI kit with metric / pieChart / barChart / dealCard are undefined).
const { value } = useJsonParser(content, kit.schema);
if (!value) return null;
return <div>{kit.render(value)}</div>;

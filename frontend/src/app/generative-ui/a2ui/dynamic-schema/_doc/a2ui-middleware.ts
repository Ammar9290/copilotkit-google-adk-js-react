// https://docs.copilotkit.ai/google-adk-js/generative-ui/a2ui/dynamic-schema
// "I opted out of auto-inject, now what?" › "The A2UIMiddleware" (verbatim; `agent` is never defined
// on the page). Not mounted: the demo keeps auto-inject on. The step after it ("The A2UI agent tool")
// is LangChain Python only (`get_a2ui_tools` + ChatOpenAI), plus a link to a Built-in Agent example.
import { A2UIMiddleware } from "@ag-ui/a2ui-middleware";

agent.use(new A2UIMiddleware({ injectA2UITool: false }));

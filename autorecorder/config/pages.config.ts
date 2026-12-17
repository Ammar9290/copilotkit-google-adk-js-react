/**
 * Pages of https://docs.copilotkit.ai/google-adk-js (Google ADK JS, React) under test, one per
 * non-excluded assignment.json page and in the same order, so the clip names match: ADKJS-react-<NN>-<videoName>.
 * Demo routes are `<route>/demo-chat` (frontend/src/app/<route>/demo-chat/page.tsx). Statuses and findings:
 * assignment.json / FINDINGS.md. Only ✅ pages are filmed; page actions are in actions/adkjs.actions.ts.
 * Not registered: Backend-section pages (incl. Inspector), Intelligence, Deploy, Learn, Other (QA-RULES §9).
 */
import { definePages } from '../core/types';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

const SLOW = { replyStartMs: 180_000, replyStreamMs: 120_000 };

export const PAGES = definePages([
  {
    id: "quickstart",
    name: "Quickstart",
    videoName: "Quickstart",
    docPath: "quickstart",
    route: "quickstart",
    ideFile: "frontend/src/app/api/copilotkit/[[...slug]]/route.ts",
    startLine: 1,
    endLine: 31,
    extraTabs: [{"filePath": "frontend/src/copilotkit/agents.ts", "startLine": 13, "endLine": 28}, {"filePath": "frontend/src/components/providers.tsx", "startLine": 1, "endLine": 22}, {"filePath": "frontend/src/app/quickstart/demo-chat/page.tsx", "startLine": 1, "endLine": 12}, {"filePath": "frontend/next.config.ts", "startLine": 1, "endLine": 12}],
    prompt: "Can you tell me a joke?",
    waitAfterPromptMs: 4000,
    timeouts: SLOW,
  },
]);

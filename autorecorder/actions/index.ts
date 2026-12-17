/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * Google ADK (JavaScript) + React (ADKJS). Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  runA2uiDynamicAction,
  runChatControlsAction,
  runFrontendToolsAction,
  runGenuiAction,
  runHeadlessThreadsAction,
  runIframeAction,
  runKeyboardSendAction,
  runMultimodalAttachmentsAction,
  runOpenGenUiAction,
  runPromptOrError,
  runThreadsDrawerAction,
  runVoiceMicAction,
  runSharedStateAction,
  runRenderingInAppDocAction,
  runAgentReadonlyAction,
  runHitlOverviewAction,
  runUseInterruptAction,
  runHeadlessInterruptsAction,
  runGovernedActionsAction,
  runWebMcpAction,
  runSubagentsAction,
} from './adkjs.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  'chat-controls': runChatControlsAction,
  'headless-ui': runKeyboardSendAction, // the hand-rolled composer: type + Enter
  'multimodal-attachments': runMultimodalAttachmentsAction,
  voice: runVoiceMicAction,
  'frontend-tools': runFrontendToolsAction,
  'threads-drawer': runThreadsDrawerAction, // chat, thread listed, New Conversation, reopen it
  'headless-threads': runHeadlessThreadsAction, // chat, the useThreads sidebar lists it
  'tool-rendering': runKeyboardSendAction, // the reply can be the weather card alone
  'state-rendering': runKeyboardSendAction,
  'tool-based': runKeyboardSendAction,
  // Components and surfaces: the reply can be a surface alone (a surface counts as the reply)
  'genui-components': runKeyboardSendAction,
  'genui-surfaces': runKeyboardSendAction,
  'genui-catalogs': runKeyboardSendAction,
  'genui-standard-catalog': runKeyboardSendAction,
  'genui-state-and-actions': runKeyboardSendAction,
  'genui-theming': runKeyboardSendAction,
  'genui-transports': runKeyboardSendAction,
  'genui-markdown-mode': runKeyboardSendAction,
  'genui-from-a2ui': runKeyboardSendAction,
  // A2UI / MCP Apps / Open Generative UI: the reply can be a surface or an iframe alone
  'a2ui-dynamic': runA2uiDynamicAction, // the A2UI surface must render without render errors
  'a2ui-fixed': runKeyboardSendAction,
  'mcp-apps': runIframeAction, // waits (up to 4 min) for the widget iframe
  'open-generative-ui': runIframeAction,
  // Interactivity / Sub-agents
  'shared-state': runSharedStateAction, // "Make it playful", then the agent writes notes
  'rendering-in-app': runRenderingInAppDocAction, // the doc's page, then the harness copy (agent="my_agent")
  'agent-readonly': runAgentReadonlyAction, // open the sidebar; the reply must name the context value
  'hitl-overview': runHitlOverviewAction, // book_call card -> Tue 3 PM; scheduler interrupt -> Wed 10 AM
  'use-interrupt': runUseInterruptAction, // scheduler interrupt -> Wed 10 AM; delete_file confirmation -> Reject
  'headless-interrupts': runHeadlessInterruptsAction, // Book call -> slot buttons -> Tue 3 PM
  'governed-actions': runGovernedActionsAction, // approval card -> Reject
  webmcp: runWebMcpAction, // agent calls searchOrders; the WebMCP stand-in calls it too
  subagents: runSubagentsAction, // the delegation log fills
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  if (!config.docOnly) await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}

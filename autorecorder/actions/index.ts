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

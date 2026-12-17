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

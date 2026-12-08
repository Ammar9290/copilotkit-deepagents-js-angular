/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take (the Quickstart).
 * Deep Agents (JavaScript) + Angular (DPJ). Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  runAgentReadonlyAction,
  runCssAction,
  runFrontendToolsAction,
  runGenUiAction,
  runGenUiStateAction,
  runHeadlessThreadsAction,
  runHeadlessUiAction,
  runHitlPageAction,
  runInterruptAction,
  runPrebuiltAction,
  runSharedStatePageAction,
  runSlotsAction,
  runThreadsDrawerAction,
  runToolBasedAction,
  runToolRenderingAction,
} from './dpj.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  'prebuilt-components': runPrebuiltAction,
  'clf-css': runCssAction,
  'clf-slots': runSlotsAction,
  'clf-headless-ui': runHeadlessUiAction,
  'threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  'frontend-tools': runFrontendToolsAction,
  'gen-ui-tool-based': runToolBasedAction,
  'gen-ui-tool-rendering': runToolRenderingAction,
  'shared-state': runSharedStatePageAction,
  'agent-readonly': runAgentReadonlyAction,
  'human-in-the-loop': runHitlPageAction,
  'use-interrupt': runInterruptAction,
  'headless-interrupts': runInterruptAction,
  // ADDED (2026-12-08): Components and surfaces sub-pages: wait for the generated surface itself.
  'genui-surfaces': runGenUiAction,
  'genui-catalogs': runGenUiAction,
  'genui-standard-catalog': runGenUiAction,
  'genui-state-and-actions': runGenUiStateAction,
  'genui-theming': runGenUiAction,
  'genui-transports': runGenUiAction,
  'genui-markdown-mode': runGenUiAction,
  'genui-from-a2ui': runGenUiAction,
};


export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // ng serve loads lazy route chunks on demand, so markup can be on screen before it is wired.
  await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}

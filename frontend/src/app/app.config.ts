import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { provideCopilotKit } from '@copilotkit/angular';

import { routes } from './app.routes';

/**
 * Quickstart step "Connect to Copilot Runtime" — the `provideCopilotKit` call
 * is verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/quickstart
 *
 * The router, hydration, and error-listener providers are this harness's.
 * One provider at the application root, so a conversation started on one demo
 * continues on every other demo that uses the same agent id.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
      withComponentInputBinding(),
    ),
    provideClientHydration(),
    provideCopilotKit({
      // CHANGED: harness port (doc: 8200), QA-RULES §4
      runtimeUrl: "http://localhost:8600/api/copilotkit",
    }),
  ],
};

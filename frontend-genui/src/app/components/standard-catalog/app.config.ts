// https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog — "Use it as it is", Angular
// tab (src/app/app.config.ts). The page prints one import and the `providers: [...]` array.
import { ApplicationConfig } from "@angular/core"; // ADDED: imports not on the page
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = { // ADDED: wrapper around the page's providers array
providers: [
  // CHANGED: runtimeUrl "/api/copilotkit" → the repo's own runtime + Deep Agent on :8600 (React precedent:
  // deepagents-js/react points this page at its own /api/copilotkit, agent sample_agent). QA-RULES §4.
  provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }),
  provideGenerativeUI({ ui: standardUI }),
],
}; // ADDED

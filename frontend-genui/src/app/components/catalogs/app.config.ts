// https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs — "Then give it to the provider",
// Angular tab (src/app/app.config.ts). The page prints only the `providers: [...]` array.
import { ApplicationConfig } from "@angular/core"; // ADDED: the page prints only the providers array
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: import not on the page
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED: import not on the page
import { shopUI } from "./shop-ui"; // ADDED: import not on the page

export const appConfig: ApplicationConfig = { // ADDED: wrapper around the page's providers array
providers: [
  // CHANGED: runtimeUrl "/api/copilotkit" → the repo's own runtime + Deep Agent on :8600 (React precedent:
  // deepagents-js/react points this page at its own /api/copilotkit, agent sample_agent). QA-RULES §4.
  provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }),
  provideGenerativeUI({ ui: shopUI }),
],
}; // ADDED

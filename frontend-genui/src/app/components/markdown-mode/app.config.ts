// https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode — "Turn it on", Angular tab
// (src/app/app.config.ts), verbatim apart from the ADDED wrapper and the CHANGED runtimeUrl.
import { ApplicationConfig } from "@angular/core"; // ADDED: the page prints only the providers array
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = { // ADDED
providers: [
  // CHANGED: runtimeUrl "/api/copilotkit" → the repo's own runtime + Deep Agent on :8600 (React precedent:
  // deepagents-js/react points this page at its own /api/copilotkit, agent sample_agent). QA-RULES §4.
  provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }),
  provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
],
}; // ADDED

// "Build your own prompt", Angular tab, verbatim (the demo's second tab). Its backend half is Python
// (`forwarded_props`); this TypeScript Deep Agent reads nothing.
export const sendContextFalseConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }), // CHANGED: as above
    //#region send-context-false
    provideGenerativeUI({ ui: standardUI, transport: "markdown", sendContext: false }),
    //#endregion
  ],
};

// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui — "Before and after", Angular tab,
// "After", verbatim (the two provider lines), with the "After" catalog.
import { ApplicationConfig } from "@angular/core"; // ADDED: imports not on the page
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { appUI } from "./after-catalog"; // ADDED

export const appConfig: ApplicationConfig = { providers: [ // ADDED
// CHANGED: runtimeUrl "/api/copilotkit" → the repo's own runtime + Deep Agent on :8600 (React precedent).
provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }),
provideGenerativeUI({ ui: appUI }),
] }; // ADDED

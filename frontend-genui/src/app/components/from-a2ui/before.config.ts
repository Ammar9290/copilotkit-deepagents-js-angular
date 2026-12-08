// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui — "Before and after", Angular tab,
// "Before", verbatim (the provider line), with the "Before" catalog.
import { ApplicationConfig } from "@angular/core"; // ADDED: imports not on the page
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { myCatalog } from "./before-catalog"; // ADDED

export const appConfig: ApplicationConfig = { providers: [ // ADDED
// CHANGED: runtimeUrl "/api/copilotkit" → the repo's own runtime + Deep Agent on :8600 (React precedent).
provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit", a2ui: { catalog: myCatalog } }),
] }; // ADDED

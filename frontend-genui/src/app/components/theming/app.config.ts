// https://docs.copilotkit.ai/deepagents/generative-ui/components/theming — the first `theme`, Angular tab
// (src/app/app.config.ts). The page prints only the provideGenerativeUI({...}) entry, verbatim below.
import { ApplicationConfig } from "@angular/core"; // ADDED: imports not on the page
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED: wrapper (the page prints the entry only)
  providers: [
    // CHANGED: the Catalogs page's provideCopilotKit({ runtimeUrl: "/api/copilotkit" }) on the repo's own
    // runtime + Deep Agent (:8600), as deepagents-js/react points this page at its own /api/copilotkit.
    provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }),
provideGenerativeUI({
  ui: standardUI,
  theme: {
    "--a2ui-color-accent": "#d97706",
    "--a2ui-font-family": "Inter, sans-serif",
    "--a2ui-radius-md": "10px",
  },
}),
  ],
}; // ADDED

// https://docs.copilotkit.ai/deepagents/generative-ui/components/transports — the page's three Angular
// provider lines, verbatim, one config each (a tab each in the demo). The page prints only the lines.
import { ApplicationConfig } from "@angular/core"; // ADDED: imports not on the page
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

// CHANGED: the Catalogs page's provideCopilotKit({ runtimeUrl: "/api/copilotkit" }) on the repo's own runtime +
// Deep Agent (:8600), as deepagents-js/react points this page at its own /api/copilotkit.
const copilotKit = provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" });

export const CONFIGS: Record<string, ApplicationConfig> = { // ADDED
  tool: { providers: [copilotKit, // ADDED
    //#region tool
    provideGenerativeUI({ ui: standardUI }),
    //#endregion
  ] },
  markdown: { providers: [copilotKit, // ADDED
    //#region markdown
    provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
    //#endregion
  ] },
  "agent-ids": { providers: [copilotKit, // ADDED
    //#region agent-ids
    provideGenerativeUI({ ui: standardUI, agentIds: ["shop"] }),
    //#endregion
  ] },
};

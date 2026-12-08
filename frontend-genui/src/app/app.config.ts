import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
// ADDED: the doc's optional step, given as prose only: "add provideGenerativeUIChart(), provideGenerativeUIMap()
// and provideGenerativeUIIcons() from the /chart, /map and /icons entries of @copilotkit/angular/generative-ui".
import { provideGenerativeUIChart } from "@copilotkit/angular/generative-ui/chart";
import { provideGenerativeUIMap } from "@copilotkit/angular/generative-ui/map";
import { provideGenerativeUIIcons } from "@copilotkit/angular/generative-ui/icons";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8603/api/copilotkit" }), // CHANGED: harness port 8603 (doc: 8200)
    provideGenerativeUI({ ui: standardUI }),
    provideGenerativeUIChart(), // ADDED: optional charts (doc prose)
    provideGenerativeUIMap(), // ADDED: optional maps (doc prose)
    provideGenerativeUIIcons(), // ADDED: optional icons (doc prose)
  ],
};

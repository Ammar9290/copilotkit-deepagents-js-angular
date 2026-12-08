// ADDED (harness): the State and actions page prints no provider; it builds on the Catalogs page's
// "Then give it to the provider" (Angular tab), given this page's functions catalog.
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui";
import { shopUI } from "./shop-ui";

export const appConfig: ApplicationConfig = {
  providers: [
    // CHANGED: runtimeUrl "/api/copilotkit" → the repo's own runtime + Deep Agent on :8600 (React precedent).
    provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }),
    provideGenerativeUI({ ui: shopUI }),
  ],
};

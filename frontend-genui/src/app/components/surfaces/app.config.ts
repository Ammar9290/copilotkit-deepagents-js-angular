// https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces — "When a component fails", Angular
// tab (src/app/app.config.ts). The page prints the provideGenerativeUI(...) call only, as a statement; it is
// kept verbatim (trailing `;` included) and handed to the root providers.
import { ApplicationConfig } from "@angular/core"; // ADDED: imports not on the page
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED
import { MyFallback } from "./my-fallback"; // ADDED: MyFallback is never printed (see my-fallback.ts)

const generativeUI = // ADDED: holds the page's statement so it can go in the providers array
provideGenerativeUI({
  ui: shopUI,
  onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
  // A component with the inputs `message` and `componentId`, and
  // `retry` if it declares it.
  errorFallback: MyFallback,
});

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    // CHANGED: the Catalogs page's provideCopilotKit({ runtimeUrl: "/api/copilotkit" }) on the repo's own
    // runtime + Deep Agent (:8600), as deepagents-js/react points this page at its own /api/copilotkit.
    provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }),
    generativeUI, // ADDED
  ],
};

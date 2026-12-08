// ADDED (harness): the Standard catalog demo root. A tab per runnable catalog of the page, each in the page's
// "Use it as it is" providers (only the `ui` differs): standardUI, the `omit` copy, the `overrides` copy.
import { Component } from "@angular/core";
import { CopilotChat, provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui";
import { activeTab, HarnessFrame } from "../harness/frame";
import { appConfig } from "./app.config";
import { appUI as omitUI } from "./omit";
import { appUI as overrideUI } from "./overrides";

const TABS = [
  { id: "standard", label: "standardUI" },
  { id: "omit", label: "omit Map / Video / HtmlView" },
  { id: "overrides", label: "overrides Card → MyCard" },
];

@Component({
  selector: "app-root",
  imports: [CopilotChat, HarnessFrame],
  template: `
    <harness-frame heading="Standard catalog" [tabs]="tabs" [active]="active">
      <copilot-chat />
    </harness-frame>
  `,
})
export class StandardCatalogApp {
  protected readonly tabs = TABS;
  protected readonly active = activeTab(TABS);
}

export function page() {
  const tab = activeTab(TABS);
  if (tab === "standard") return { App: StandardCatalogApp, appConfig };
  const ui = tab === "omit" ? omitUI : overrideUI;
  return {
    App: StandardCatalogApp,
    appConfig: {
      providers: [
        provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }), // CHANGED: as app.config.ts
        provideGenerativeUI({ ui }),
      ],
    },
  };
}

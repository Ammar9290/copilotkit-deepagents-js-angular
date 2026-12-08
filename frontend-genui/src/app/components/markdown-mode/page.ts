// ADDED (harness): the Markdown mode demo root — a tab per provider config of the page (app.config.ts).
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { activeTab, HarnessFrame } from "../harness/frame";
import { appConfig, sendContextFalseConfig } from "./app.config";

const TABS = [
  { id: "markdown", label: 'transport: "markdown"' },
  { id: "send-context-false", label: "sendContext: false" },
];

@Component({
  selector: "app-root",
  imports: [CopilotChat, HarnessFrame],
  template: `
    <harness-frame heading="Markdown mode — standardUI, markdown transport" [tabs]="tabs" [active]="active">
      <copilot-chat />
    </harness-frame>
  `,
})
export class MarkdownModeApp {
  protected readonly tabs = TABS;
  protected readonly active = activeTab(TABS);
}

export function page() {
  return { App: MarkdownModeApp, appConfig: activeTab(TABS) === "markdown" ? appConfig : sendContextFalseConfig };
}

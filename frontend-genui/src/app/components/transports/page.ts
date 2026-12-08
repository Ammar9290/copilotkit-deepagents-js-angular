// ADDED (harness): the Transports demo root — a tab per provider config of the page (app.config.ts). No agent
// here is called "shop", so on that tab this agent is one of "the other agents" and gets no UI.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { activeTab, HarnessFrame } from "../harness/frame";
import { CONFIGS } from "./app.config";

const TABS = [
  { id: "tool", label: "Tool (default)" },
  { id: "markdown", label: "Markdown" },
  { id: "agent-ids", label: 'agentIds: ["shop"]' },
];

@Component({
  selector: "app-root",
  imports: [CopilotChat, HarnessFrame],
  template: `
    <harness-frame heading="Transports — standardUI" [tabs]="tabs" [active]="active">
      <copilot-chat />
    </harness-frame>
  `,
})
export class TransportsApp {
  protected readonly tabs = TABS;
  protected readonly active = activeTab(TABS);
}

export function page() {
  return { App: TransportsApp, appConfig: CONFIGS[activeTab(TABS)]! };
}

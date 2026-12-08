// ADDED (harness): the Adopt from A2UI demo root — a tab each for the page's "Before" (A2UI v0.9 `a2ui` option)
// and "After" (provideGenerativeUI) providers, each with its catalog (the reader's Airport / Arrow renderers ADDED as stand-ins, owner decision
// 2026-12-08). Each config module is loaded only for its
// tab, so a catalog that throws while loading shows its error here (src/main.ts) and nowhere else.
import { Component, type ApplicationConfig } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { activeTab, HarnessFrame } from "../harness/frame";

// The migrated ("After") provider is the default tab: it is where the page ends up.
const TABS = [
  { id: "after", label: "After (A2UI 1.0)" },
  { id: "before", label: "Before (A2UI v0.9)" },
];

@Component({
  selector: "app-root",
  imports: [CopilotChat, HarnessFrame],
  template: `
    <harness-frame heading="Adopt from A2UI — catalog: acme/flights" [tabs]="tabs" [active]="active">
      <copilot-chat />
    </harness-frame>
  `,
})
export class FromA2UIApp {
  protected readonly tabs = TABS;
  protected readonly active = activeTab(TABS);
}

export async function page(): Promise<{ App: typeof FromA2UIApp; appConfig: ApplicationConfig }> {
  const { appConfig } =
    activeTab(TABS) === "before" ? await import("./before.config") : await import("./after.config");
  return { App: FromA2UIApp, appConfig };
}

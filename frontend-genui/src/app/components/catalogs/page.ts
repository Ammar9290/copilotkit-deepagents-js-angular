// ADDED (harness): the Catalogs demo root — the page's catalog in the page's provider, and a chat.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { HarnessFrame } from "../harness/frame";
import { appConfig } from "./app.config";

@Component({
  selector: "app-root",
  imports: [CopilotChat, HarnessFrame],
  template: `
    <harness-frame heading="Catalogs — catalog: acme/shop@1">
      <copilot-chat />
    </harness-frame>
  `,
})
export class CatalogsApp {}

export function page() {
  return { App: CatalogsApp, appConfig };
}

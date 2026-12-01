/**
 * Prebuilt Components — "Use a popup or sidebar", verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/prebuilt-components
 *
 * Only the selector differs: the doc mounts this as `app-root`, which is
 * already this harness's root, so it is `app-popup-sidebar` here.
 *
 * Both `open` signals start `false`, as published, and the doc gives no
 * button for the sidebar — only the popup has a built-in launcher. The demo
 * route adds an "Open sidebar" button outside this component.
 */
import { Component, signal } from "@angular/core";
import { CopilotPopup, CopilotSidebar } from "@copilotkit/angular";

@Component({
  selector: "app-popup-sidebar",
  imports: [CopilotPopup, CopilotSidebar],
  template: `
    <copilot-popup
      [(open)]="popupOpen"
      title="Support assistant"
      [clickOutsideToClose]="true"
    />

    <copilot-sidebar
      [(open)]="sidebarOpen"
      mode="docked"
      position="right"
      title="Workspace assistant"
      [width]="480"
    />
  `,
})
export class AppComponent {
  readonly popupOpen = signal(false);
  readonly sidebarOpen = signal(false);
}

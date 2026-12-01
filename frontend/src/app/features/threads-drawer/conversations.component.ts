/**
 * Threads Drawer, verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/prebuilt-components/copilot-threads-drawer
 *
 * The drawer reads the platform's `threads` license feature. This runtime
 * runs without Intelligence, so the drawer renders its locked state.
 */
import { Component } from "@angular/core";
import {
  CopilotChat,
  CopilotThreadsDrawer,
  provideCopilotChatConfiguration,
} from "@copilotkit/angular";

@Component({
  selector: "app-conversations",
  imports: [CopilotChat, CopilotThreadsDrawer],
  providers: [provideCopilotChatConfiguration({ agentId: "support" })],
  template: `
    <copilot-threads-drawer agentId="support" [limit]="20" />
    <copilot-chat />
  `,
})
export class ConversationsComponent {}

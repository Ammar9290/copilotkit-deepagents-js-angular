/**
 * Slots — the chat that receives the replacement component, verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/custom-look-and-feel/slots
 *
 * `assistantMessageClass="support-answer"` is the doc's; no CSS for
 * `.support-answer` is published, so it adds a class and nothing else.
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CustomAssistantMessageComponent } from "./custom-assistant-message.component";

@Component({
  selector: "app-support-chat",
  imports: [CopilotChat],
  template: `
    <copilot-chat
      [assistantMessageComponent]="assistantMessageComponent"
      assistantMessageClass="support-answer"
    />
  `,
})
export class SupportChatComponent {
  protected readonly assistantMessageComponent =
    CustomAssistantMessageComponent;
}

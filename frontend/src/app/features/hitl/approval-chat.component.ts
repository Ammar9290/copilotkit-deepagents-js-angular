/**
 * Harness code: "Register the tool from the component or service that owns
 * the decision UI." The doc does not show that owner, so this is one —
 * it provides and injects `ApprovalToolsService`, and mounts the chat the
 * approval card renders in.
 */
import { Component, inject } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

import { ApprovalToolsService } from './approval-tools.service';

@Component({
  selector: 'app-approval-chat',
  imports: [CopilotChat],
  providers: [ApprovalToolsService],
  template: `<div style="height: 100%"><copilot-chat /></div>`,
})
export class ApprovalChatComponent {
  private readonly approvalTools = inject(ApprovalToolsService);
}

/**
 * Harness host for Headless Threads — "Resume a specific thread".
 * https://docs.copilotkit.ai/angular/deepagents/headless-threads
 *
 * The doc publishes only the template line
 * `<copilot-chat agentId="support" [threadId]="selectedThreadId()" />`.
 * The `selectedThreadId` signal it reads is not shown, so this component
 * declares it. Nothing sets it, because the doc's thread list only logs the
 * id it is given.
 */
import { Component, signal } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

import { ThreadListComponent } from './thread-list.component';

@Component({
  selector: 'app-resume-thread-chat',
  imports: [CopilotChat, ThreadListComponent],
  template: `
    <div class="flex h-full">
      <aside class="w-64 shrink-0 space-y-2 overflow-y-auto border-r border-slate-200 p-4">
        <app-thread-list />
      </aside>
      <div class="min-w-0 flex-1">
        <copilot-chat agentId="support" [threadId]="selectedThreadId()" />
      </div>
    </div>
  `,
})
export class ResumeThreadChatComponent {
  protected readonly selectedThreadId = signal<string | undefined>(undefined);
}

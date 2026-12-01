import { Component, input } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

/**
 * Harness layout for demos whose doc component is not a chat itself (a state
 * panel, a context publisher, an interrupt panel): the doc component in a
 * labelled side column, and a `copilot-chat` on the same agent beside it.
 */
@Component({
  selector: 'app-chat-beside',
  imports: [CopilotChat],
  template: `
    <div class="flex h-full flex-col md:flex-row">
      <section
        class="shrink-0 space-y-3 overflow-y-auto border-b border-slate-200 bg-slate-50 p-4 text-sm md:w-80 md:border-r md:border-b-0"
        [attr.aria-label]="label()"
      >
        <h2 class="text-xs font-bold tracking-wide text-slate-600 uppercase">
          {{ label() }}
        </h2>
        <ng-content />
      </section>
      <div class="min-h-0 min-w-0 flex-1">
        @if (agentId(); as id) {
          <copilot-chat [agentId]="id" />
        } @else {
          <copilot-chat />
        }
      </div>
    </div>
  `,
})
export class ChatBeside {
  readonly label = input.required<string>();
  readonly agentId = input<string>();
}

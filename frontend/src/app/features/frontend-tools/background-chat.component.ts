/**
 * Frontend Tools — the registration the doc describes in prose:
 * "Register that config from a component or service with
 * `registerFrontendTool(createBackgroundTool(background))`."
 * https://docs.copilotkit.ai/angular/deepagents/frontend-tools
 *
 * The call is the doc's. The component around it — the `background` signal,
 * the style binding that makes the tool visible, the chat — is harness code.
 */
import { Component, signal } from '@angular/core';
import { CopilotChat, registerFrontendTool } from '@copilotkit/angular';

import { DEFAULT_BACKGROUND, createBackgroundTool } from './tool-feature-model';

@Component({
  selector: 'app-background-chat',
  imports: [CopilotChat],
  template: `
    <div class="h-full p-6" [style.background]="background()">
      <div class="h-full overflow-hidden rounded-xl bg-white shadow-xl">
        <copilot-chat />
      </div>
    </div>
  `,
})
export class BackgroundChatComponent {
  protected readonly background = signal(DEFAULT_BACKGROUND);

  constructor() {
    registerFrontendTool(createBackgroundTool(this.background));
  }
}

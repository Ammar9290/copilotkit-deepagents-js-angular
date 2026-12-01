/**
 * Components as Tools — the `registerComponent` call, verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/generative-ui/tool-based
 *
 * The doc shows the call bare. It needs an injection context, so it sits in
 * this component's constructor next to a chat; that wrapper is harness code.
 */
import { Component } from '@angular/core';
import { CopilotChat, registerComponent } from '@copilotkit/angular';
import { z } from 'zod';

import { IncidentCardComponent } from './incident-card.component';

@Component({
  selector: 'app-incident-chat',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat /></div>`,
})
export class IncidentChatComponent {
  constructor() {
    registerComponent({
      name: "show_incident",
      description: "Show one incident from the incident table.",
      parameters: z.object({
        id: z.string().describe("The incident id, such as INC-4711"),
        severity: z.string().describe("One of sev1, sev2, sev3"),
      }),
      component: IncidentCardComponent,
    });
  }
}

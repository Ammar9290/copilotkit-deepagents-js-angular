/**
 * Connect AG-UI agents — "Subscribing to AG-UI events".
 * https://docs.copilotkit.ai/angular/deepagents/backend/ag-ui
 *
 * The doc publishes class members, not a component. The field declarations
 * and constructor body are verbatim; the `@Component` around them, its
 * imports, and the empty template are harness code. The callbacks log to the
 * browser console, so open devtools to see them.
 */
import { Component, DestroyRef, inject } from '@angular/core';
import { injectAgentStore } from '@copilotkit/angular';

@Component({
  selector: 'app-agent-events',
  template: `<p>Streaming events are logged to the browser console.</p>`,
})
export class AgentEventsComponent {
  private readonly destroyRef = inject(DestroyRef);
  readonly store = injectAgentStore("research-agent");

  constructor() {
    const subscription = this.store().agent.subscribe({
      onTextMessageContentEvent({ textMessageBuffer }) {
        console.log("Streaming text:", textMessageBuffer);
      },
      onToolCallEndEvent({ toolCallName, toolCallArgs }) {
        console.log("Tool called:", toolCallName, toolCallArgs);
      },
      onStateChanged({ agent }) {
        console.log("State changed:", agent.state);
      },
    });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}

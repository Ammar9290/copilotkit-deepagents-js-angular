/**
 * Chrome-free demo routes. Each one mounts exactly the feature its doc route
 * documents, with nothing but a thin back-bar above it, so a demo can be
 * screen-recorded on its own.
 *
 * All demos share the application-root CopilotKit provider, so demos on the
 * same agent id show the same conversation.
 */
import { Component, type Type } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

import { ChatBeside } from '../components/chat-beside';
import { AgentEventsComponent } from '../features/ag-ui/agent-events.component';
import { AgentStatusComponent } from '../features/ag-ui/agent-status.component';
import { AccountContextComponent } from '../features/agent-readonly/account-context.component';
import { SelectionContextComponent } from '../features/agent-readonly/selection-context.component';
import { IncidentChatComponent } from '../features/components-as-tools/incident-chat.component';
import { ScopedChatComponent } from '../features/custom-look-and-feel/scoped-chat.component';
import { BackgroundChatComponent } from '../features/frontend-tools/background-chat.component';
import { TicketApprovalComponent } from '../features/headless-interrupts/ticket-approval.component';
import { ResumeThreadChatComponent } from '../features/headless-threads/resume-thread-chat.component';
import { HeadlessChatComponent } from '../features/headless-ui/headless-chat.component';
import { ApprovalChatComponent } from '../features/hitl/approval-chat.component';
import { PrebuiltComponentsDemoComponent } from '../features/prebuilt-components/prebuilt-components-demo.component';
import { QuickstartChat } from '../features/quickstart/quickstart-chat';
import { WorkspaceComponent } from '../features/shared-state/workspace.component';
import { SupportChatComponent as SlotsChatComponent } from '../features/slots/support-chat.component';
import { ConversationsComponent } from '../features/threads-drawer/conversations.component';
import { ToolRenderingDemoComponent } from '../features/tool-rendering/tool-rendering-demo.component';
// ADDED (harness): Advanced Configuration demo, ported from claude-sdk-typescript/angular.
import { AgentPickerChatComponent } from '../features/built-in-agent/agent-picker-chat.component';
import { ADVANCED_CONFIGURATION_AGENTS } from '../features/built-in-agent/agent-options';
import { InterruptPanelComponent } from '../features/use-interrupt/interrupt-panel.component';

@Component({
  selector: 'app-shared-state-demo',
  imports: [ChatBeside, WorkspaceComponent],
  template: `<app-chat-beside label="Agent state"><app-workspace /></app-chat-beside>`,
})
class SharedStateDemo {}

@Component({
  selector: 'app-agent-readonly-demo',
  imports: [ChatBeside, AccountContextComponent, SelectionContextComponent],
  template: `
    <app-chat-beside label="Published context">
      <p>userName: Ada · selected: record-42</p>
      <app-account-context />
      <app-selection-context />
    </app-chat-beside>
  `,
})
class AgentReadonlyDemo {}

@Component({
  selector: 'app-use-interrupt-demo',
  imports: [ChatBeside, InterruptPanelComponent],
  template: `
    <app-chat-beside label="Pending decision">
      <p>Idle until the agent emits an interrupt.</p>
      <app-interrupt-panel />
    </app-chat-beside>
  `,
})
class UseInterruptDemo {}

@Component({
  selector: 'app-headless-interrupts-demo',
  imports: [ChatBeside, TicketApprovalComponent],
  template: `
    <app-chat-beside label="Ticketing interrupt" agentId="ticketing">
      <p>Idle until the agent emits an interrupt.</p>
      <app-ticket-approval />
    </app-chat-beside>
  `,
})
class HeadlessInterruptsDemo {}

@Component({
  selector: 'app-ag-ui-demo',
  imports: [ChatBeside, AgentStatusComponent, AgentEventsComponent],
  template: `
    <app-chat-beside label="research-agent" agentId="research-agent">
      <app-agent-status />
      <app-agent-events />
    </app-chat-beside>
  `,
})
class AgUiDemo {}

@Component({
  selector: 'app-echo-demo',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat agentId="echo" /></div>`,
})
class EchoDemo {}

@Component({
  selector: 'app-advanced-configuration-demo',
  imports: [AgentPickerChatComponent],
  template: `<div class="h-full"><app-agent-picker-chat [agents]="agents" /></div>`,
})
class AdvancedConfigurationDemo {
  protected readonly agents = ADVANCED_CONFIGURATION_AGENTS;
}

// ADDED (harness): Components and surfaces (React docs page, Angular tab). provideGenerativeUI must be in the
// ROOT providers, so the page is its own app in frontend-genui/ (ng serve :4381, runtime :8603); this demo
// route only sends the browser there, so this app's root providers stay unchanged for every other page.
@Component({
  selector: 'app-genui-components-demo',
  template: `<p class="p-4">This demo runs in <code>frontend-genui/</code> (:4381).</p>`,
})
class GenUiComponentsDemo {
  constructor() {
    if (typeof window !== 'undefined') window.location.replace('http://localhost:4381/');
  }
}

// ADDED (harness, 2026-12-08): the Components and surfaces sub-pages (React docs pages, Angular tab code). Each
// puts its own provideGenerativeUI in the ROOT providers, so each is its own root in frontend-genui/ (:4381,
// path /<sub>, see frontend-genui/src/app/components/sub-pages.ts); its demo route only sends the browser there.
function genUiSubPageDemo(sub: string): Type<unknown> {
  @Component({
    selector: 'app-genui-sub-page-demo',
    template: `<p class="p-4">This demo runs in <code>frontend-genui/</code> (:4381/{{ sub }}).</p>`,
  })
  class GenUiSubPageDemo {
    protected readonly sub = sub;
    constructor() {
      if (typeof window !== 'undefined') window.location.replace(`http://localhost:4381/${sub}`);
    }
  }
  return GenUiSubPageDemo;
}

/** Doc route path → the component its `/demo` route mounts. */
export const DEMOS: Record<string, Type<unknown>> = {
  '/quickstart': QuickstartChat,
  '/prebuilt-components': PrebuiltComponentsDemoComponent,
  '/custom-look-and-feel/css': ScopedChatComponent,
  '/custom-look-and-feel/slots': SlotsChatComponent,
  '/custom-look-and-feel/headless-ui': HeadlessChatComponent,
  '/prebuilt-components/copilot-threads-drawer': ConversationsComponent,
  '/headless-threads': ResumeThreadChatComponent,
  '/frontend-tools': BackgroundChatComponent,
  '/generative-ui/tool-based': IncidentChatComponent,
  '/generative-ui/tool-rendering': ToolRenderingDemoComponent,
  '/shared-state': SharedStateDemo,
  '/shared-state/agent-readonly': AgentReadonlyDemo,
  '/human-in-the-loop': ApprovalChatComponent,
  '/human-in-the-loop/useInterrupt': UseInterruptDemo,
  '/human-in-the-loop/headless': HeadlessInterruptsDemo,
  '/backend/custom-ag-ui-agent': EchoDemo,
  '/backend/ag-ui': AgUiDemo,
  '/advanced-configuration': AdvancedConfigurationDemo, // ADDED (harness)
  '/generative-ui/components': GenUiComponentsDemo, // ADDED (harness): redirects to frontend-genui/
  '/generative-ui/components/surfaces': genUiSubPageDemo('surfaces'), // ADDED (harness): redirects to frontend-genui/surfaces
  '/generative-ui/components/catalogs': genUiSubPageDemo('catalogs'), // ADDED (harness): redirects to frontend-genui/catalogs
  '/generative-ui/components/standard-catalog': genUiSubPageDemo('standard-catalog'), // ADDED (harness): redirects to frontend-genui/standard-catalog
  '/generative-ui/components/state-and-actions': genUiSubPageDemo('state-and-actions'), // ADDED (harness): redirects to frontend-genui/state-and-actions
  '/generative-ui/components/theming': genUiSubPageDemo('theming'), // ADDED (harness): redirects to frontend-genui/theming
  '/generative-ui/components/transports': genUiSubPageDemo('transports'), // ADDED (harness): redirects to frontend-genui/transports
  '/generative-ui/components/markdown-mode': genUiSubPageDemo('markdown-mode'), // ADDED (harness): redirects to frontend-genui/markdown-mode
  '/generative-ui/components/from-a2ui': genUiSubPageDemo('from-a2ui'), // ADDED (harness): redirects to frontend-genui/from-a2ui
};

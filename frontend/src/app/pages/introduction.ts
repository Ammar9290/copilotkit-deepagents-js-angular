import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BackendHealth } from '../components/backend-health';
import { DocDriftPanel } from '../components/doc-drift-panel';
import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, StatusBadge } from '../components/ui';
import { NAV } from '../lib/nav-config';

@Component({
  selector: 'app-introduction-page',
  imports: [
    RouterLink,
    RouteHeader,
    BackendHealth,
    DocDriftPanel,
    Panel,
    Callout,
    SourceCode,
    StatusBadge,
  ],
  template: `
    <app-route-header path="/" />

    <div class="space-y-6">
      <app-backend-health />

      <doc-drift-panel />

      <ui-panel heading="What this is">
        <p class="text-sm">
          A navigable test harness for the Angular + DeepAgents section of the
          CopilotKit docs. Every section in the sidebar is a route at its doc
          slug. Each route shows how to test the feature, the exact source that
          runs, and every code block quoted from its doc page.
        </p>
        <p class="mt-3 text-sm">
          Routes with a live feature are split in two: the route itself holds
          the notes and source, and
          <code>&lt;route&gt;/demo</code> holds just the running feature with
          no page chrome. Where the published code does not work against this
          stack, it is kept as published and the route says why.
        </p>
      </ui-panel>

      <ui-panel heading="Architecture">
        <pre
          class="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100"
        ><code>Browser (Angular 22, zoneless)
  &#124;  &#64;copilotkit/angular — provideCopilotKit, copilot-chat, signal APIs
  &#124;  http://localhost:8200/api/copilotkit   (multi-route)
  v
Copilot Runtime  ·  localhost:8200        &#8592; Node, frontend/server.ts
  &#124;  CopilotRuntime(&#123; agents, runner: new InMemoryAgentRunner() &#125;)
  &#124;  default · support · ticketing · research-agent &#8594; LangGraphAgent
  &#124;  echo &#8594; EchoAgent (in-process, no model)
  v
DeepAgents graph  ·  localhost:2024       &#8592; LangGraph API, backend/agent.ts
  &#124;  createDeepAgent(&#123; model, tools, middleware &#125;) as "sample_agent"
  v
Model  (openai:gpt-6-luna)</code></pre>

        <p class="mt-3 text-sm">
          Angular has no server route, so the runtime is its own Node process.
          The model key only reaches the DeepAgents process.
        </p>
      </ui-panel>

      <ui-callout title="Both backends must be running">
        Start the DeepAgents graph with
        <code>npx &#64;langchain/langgraph-cli dev</code> from
        <code>backend/</code>, and the runtime plus the app with
        <code>npm run dev</code> from <code>frontend/</code>.
      </ui-callout>

      <ui-panel heading="Sections">
        <ul class="space-y-4 text-sm">
          @for (group of nav; track group.title) {
            <li>
              <p class="font-semibold text-[var(--ink)]">{{ group.title }}</p>
              <ul class="mt-1 space-y-1">
                @for (route of group.routes; track route.path) {
                  <li class="flex flex-wrap items-baseline gap-2">
                    <a
                      [routerLink]="route.path"
                      class="text-blue-700 underline decoration-dotted"
                      >{{ route.title }}</a
                    >
                    <ui-status-badge [status]="route.status" />
                    <span class="text-[var(--ink-soft)]">{{ route.summary }}</span>
                  </li>
                }
              </ul>
            </li>
          }
        </ul>
      </ui-panel>

      <ui-panel heading="The runtime binding">
        <p class="mb-3 text-sm">
          The one file that ties CopilotKit to DeepAgents, read off disk at
          build time.
        </p>
        <ui-source path="server.ts" />
      </ui-panel>
    </div>
  `,
})
export default class IntroductionPage {
  protected readonly nav = NAV;
}

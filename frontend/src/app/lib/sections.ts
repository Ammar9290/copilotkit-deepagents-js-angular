/**
 * What each doc route says beyond its nav entry: how to test it, which files
 * implement it, and where the published code and this repo part ways.
 *
 * Every route also lists the code blocks quoted from its doc page, read from
 * `doc-samples/` — that list is derived, not written here.
 *
 * Strings are trusted, static HTML owned by this repo (inline `<code>`,
 * `<em>`, `<strong>` only).
 */

export interface SectionPanel {
  heading: string;
  body?: string;
  /** Repo-relative paths that run, rendered from the generated source map. */
  sources?: string[];
}

export interface SectionNote {
  title: string;
  body: string;
  tone?: 'info' | 'warn';
}

export interface Section {
  /** Steps plus pass/fail, as HTML. */
  tryIt?: string;
  panels?: SectionPanel[];
  notes?: SectionNote[];
  /** Expand the quoted doc code by default — for routes that mount nothing. */
  quotedOpen?: boolean;
}

const NO_PAGE: Section = {
  notes: [
    {
      title: 'No doc page to implement',
      tone: 'warn',
      body: 'This section was requested from the sidebar, but the Angular + DeepAgents docs have no page for it: the URL answers <code>308</code> to its parent page, and <code>.md</code> returns <code>404</code>. Doc sync tracks the URL, so the day a page appears it shows up as a change on <code>/doc-sync</code>.',
    },
  ],
};

const BUILT_IN_AGENT_NOTE: SectionNote = {
  title: 'Built-in Agent, not DeepAgents',
  body: 'This page belongs to the Built-in Agent integration and lives at <code>/angular/…</code>, not <code>/angular/deepagents/…</code>. Every sample constructs a <code>BuiltInAgent</code> in a <code>src/copilotkit.ts</code> this stack does not have; the runtime here serves the DeepAgents graph through <code>LangGraphAgent</code>. The code below is quoted exactly as published and is not mounted.',
};

export const SECTIONS: Record<string, Section> = {
  '/quickstart': {
    tryIt:
      'Open the demo and send <em>Can you tell me a joke?</em><br><strong>Pass:</strong> tokens stream in and render as markdown. <strong>Fail:</strong> nothing streams — check the connection panel on the Introduction route.',
    panels: [
      {
        heading: 'Import the styles',
        body: 'The package stylesheet is the first CopilotKit import in the global stylesheet. Tailwind and the harness chrome sit around it.',
        sources: ['src/styles.css'],
      },
      {
        heading: 'Connect to Copilot Runtime',
        body: 'The <code>provideCopilotKit</code> call is the doc’s. The other providers are the harness’s router and hydration.',
        sources: ['src/app/app.config.ts'],
      },
      {
        heading: 'Add the chat UI',
        sources: ['src/app/features/quickstart/quickstart-chat.ts'],
      },
      {
        heading: 'Connect the selected agent backend',
        body: 'The quickstart defers this step to the Copilot Runtime guide “for its runtime adapter, credentials, and server command”. That guide has no DeepAgents adapter — see the <code>/backend/copilot-runtime</code> route. This is the runtime that actually runs.',
        sources: ['server.ts'],
      },
    ],
    notes: [
      {
        title: 'Open Inspector and confirm setup',
        body: 'The quickstart’s last step is the Inspector button on localhost. Its <strong>Rich Threads</strong> tab shows the locked state with <em>Copy setup prompt</em>, because this runtime runs without Intelligence.',
      },
    ],
  },

  '/prebuilt-components': {
    tryIt:
      'Open the demo. Send a message in the inline chat, then click the popup launcher and send one there, then click <em>Open sidebar</em>.<br><strong>Pass:</strong> all three surfaces answer; the popup and sidebar trap focus and close on Escape. <strong>Fail:</strong> the inline chat errors with an unknown agent — the runtime is not registering <code>support</code>.',
    panels: [
      {
        heading: 'Add an inline chat',
        sources: ['src/app/features/prebuilt-components/support-chat.component.ts'],
      },
      {
        heading: 'Use a popup or sidebar',
        sources: ['src/app/features/prebuilt-components/app.component.ts'],
      },
      {
        heading: 'Demo wiring',
        body: 'Harness code. The doc’s sidebar starts closed and the page gives it no launcher, so the demo adds an <em>Open sidebar</em> button.',
        sources: [
          'src/app/features/prebuilt-components/prebuilt-components-demo.component.ts',
        ],
      },
    ],
  },

  '/custom-look-and-feel/css': {
    tryIt:
      'Open the demo and send a message.<br><strong>Pass:</strong> your message is white on blue, the reply is dark blue on pale blue, both rounded. <strong>Fail:</strong> default styling — the scope class is missing from the host.',
    panels: [
      {
        heading: 'Scope CSS changes',
        body: 'The doc’s two rules are the last block of the global stylesheet.',
        sources: ['src/styles.css'],
      },
      {
        heading: 'The scoped host',
        body: 'The doc says to put a scope class on your feature host but does not show one. This is that host.',
        sources: ['src/app/features/custom-look-and-feel/scoped-chat.component.ts'],
      },
    ],
  },

  '/custom-look-and-feel/slots': {
    tryIt:
      'Open the demo and send a message.<br><strong>Pass:</strong> each reply renders as an <code>&lt;article&gt;</code> labelled “Assistant” with the content as plain text (no markdown). <strong>Fail:</strong> the default assistant bubble.',
    panels: [
      {
        heading: 'Replace an assistant message',
        sources: [
          'src/app/features/slots/custom-assistant-message.component.ts',
          'src/app/features/slots/support-chat.component.ts',
        ],
      },
    ],
  },

  '/custom-look-and-feel/headless-ui': {
    tryIt:
      'Open the demo, type a message and click <strong>Send</strong>.<br><strong>Pass:</strong> your message appears, then “Agent is working…”, then the reply. <strong>Expected oddity:</strong> extra entries may appear — see the note.',
    panels: [
      {
        heading: 'Build a headless chat',
        sources: ['src/app/features/headless-ui/headless-chat.component.ts'],
      },
    ],
    notes: [
      {
        title: 'No role filter, as published',
        tone: 'warn',
        body: '<code>store().messages()</code> is the agent’s whole message list. The LangGraph graph carries system and tool messages too — including the context <code>copilotkitMiddleware</code> injects — and this template prints every one. <code>copilot-chat</code> filters them out; the doc’s template does not.',
      },
    ],
  },

  '/prebuilt-components/copilot-threads-drawer': {
    tryIt:
      'Open the demo.<br><strong>Pass (unlicensed):</strong> the drawer renders its locked state and the chat still works. <strong>Pass (licensed):</strong> the drawer lists, switches, and creates threads for <code>support</code>.',
    panels: [
      {
        heading: 'Threads Drawer',
        sources: ['src/app/features/threads-drawer/conversations.component.ts'],
      },
    ],
  },

  '/headless-threads': {
    tryIt:
      'Open the demo.<br><strong>Pass (unlicensed):</strong> “New conversation” renders and the list stays empty. Clicking a thread logs its id to the console and does not switch the chat — the doc’s <code>select()</code> only logs.',
    panels: [
      {
        heading: 'Resume a specific thread',
        body: 'The doc publishes one template line for this. The component declaring <code>selectedThreadId</code> is harness code.',
        sources: [
          'src/app/features/headless-threads/resume-thread-chat.component.ts',
        ],
      },
      {
        heading: 'Custom thread list',
        sources: ['src/app/features/headless-threads/thread-list.component.ts'],
      },
    ],
  },

  '/frontend-tools': {
    tryIt:
      'Open the demo and ask <em>Change the background to a sunset gradient</em>.<br><strong>Pass:</strong> the page behind the chat turns orange-to-violet and the agent confirms. <strong>Fail:</strong> the run hangs — the tool is not registered on the page.',
    panels: [
      {
        heading: 'Register a browser tool',
        body: '<code>createBackgroundTool</code> matches the doc. The imports, <code>BackgroundToolArgs</code>, and <code>resolveGradient</code> above it are not on the page and are filled in.',
        sources: ['src/app/features/frontend-tools/tool-feature-model.ts'],
      },
      {
        heading: 'registerFrontendTool(createBackgroundTool(background))',
        sources: ['src/app/features/frontend-tools/background-chat.component.ts'],
      },
    ],
  },

  '/generative-ui': {
    quotedOpen: true,
    notes: [
      {
        title: 'Tracked paths',
        body: 'This harness implements the two “Controlled” pages: <strong>Components as Tools</strong> (<code>registerComponent</code>) and <strong>Tool Call Rendering</strong> (<code>registerFrontendTool</code> / <code>registerRenderToolCall</code>). The A2UI, Open Generative UI, and MCP Apps rows were not in the requested section list.',
      },
    ],
  },

  '/generative-ui/tool-based': {
    tryIt:
      'Open the demo and ask <em>Show me incident INC-4711, severity sev2</em>.<br><strong>Pass:</strong> “Loading incident…” and then a card with <strong>INC-4711</strong> and <em>sev2</em>. <strong>Fail:</strong> plain text — the component is not registered.',
    panels: [
      {
        heading: 'Let the agent display one of your components',
        sources: [
          'src/app/features/components-as-tools/incident-card.component.ts',
          'src/app/features/components-as-tools/incident-chat.component.ts',
        ],
      },
    ],
    notes: [
      {
        title: 'A well-formed component is not a correct one',
        tone: 'warn',
        body: 'The model invents the props. There is no incident table in this stack, so any card the demo renders is fabricated by the model — which is exactly the page’s warning.',
      },
    ],
  },

  '/generative-ui/tool-rendering': {
    tryIt:
      'Open the demo and ask <em>What’s the weather in Paris?</em> under each toggle.<br><strong>registerFrontendTool — expected broken:</strong> the card shows “Loading weather for Paris”, then Paris and an HTML document as the result, because <code>/api/weather</code> does not exist. <strong>registerRenderToolCall — expected broken:</strong> no card; the agent answers in text from its own <code>get_weather</code> tool.',
    panels: [
      {
        heading: 'Render a tool result',
        sources: ['src/app/features/tool-rendering/weather-card.component.ts'],
      },
      {
        heading: 'When the tool runs in the browser',
        sources: [
          'src/app/features/tool-rendering/weather-frontend-tool.component.ts',
        ],
      },
      {
        heading: 'When the tool runs on the server',
        sources: [
          'src/app/features/tool-rendering/weather-render-only.component.ts',
        ],
      },
      {
        heading: 'Demo wiring',
        body: 'Both registrations claim <code>getWeather</code>, so the demo mounts one at a time.',
        sources: [
          'src/app/features/tool-rendering/tool-rendering-demo.component.ts',
        ],
      },
    ],
    notes: [
      {
        title: 'Two independent breakages, left as published',
        tone: 'warn',
        body: '1. The frontend handler fetches <code>/api/weather?city=…</code>; no process in this stack serves it. 2. The render-only registration matches by exact name; <code>backend/agent.ts</code> declares <code>get_weather(location)</code>, not <code>getWeather(city)</code>.',
      },
    ],
  },

  // ADDED (2026-12-08, owner's request): React docs page, Angular tab, built in its own app (frontend-genui/).
  '/generative-ui/components': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381) and send <em>Compare the Starter, Team, and Enterprise plans in a table</em>.<br><strong>Pass:</strong> a table component fills in inside the reply. <strong>Fail:</strong> text only, or the run errors.',
    panels: [
      {
        heading: 'Add the runtime and an agent',
        body: 'The doc’s <code>server.ts</code>: a <code>BuiltInAgent</code> in TanStack factory mode on <code>gpt-6-luna</code>. Only the port changed (8200 → 8603).',
        sources: ['../frontend-genui/server.ts'],
      },
      {
        heading: 'Turn on generative UI',
        body: '<code>provideGenerativeUI({ ui: standardUI })</code> in the root providers, the chat stylesheet, and a <code>&lt;copilot-chat /&gt;</code>. The chart, map and icon providers are the doc’s optional step, given in prose only.',
        sources: [
          '../frontend-genui/src/app/app.config.ts',
          '../frontend-genui/src/styles.css',
          '../frontend-genui/src/app/app.ts',
        ],
      },
    ],
    notes: [
      {
        title: 'The runtime never answers (FINDINGS.md #7)',
        tone: 'warn',
        body: '<code>npx tsx server.ts</code> exits at once with <code>ERR_PACKAGE_PATH_NOT_EXPORTED</code>: <code>@tanstack/ai</code> is ESM-only and an Angular app’s <code>package.json</code> has no <code>"type": "module"</code>. Run as ESM, every run still fails with <code>chat() needs a threadId</code>, because the factory never passes one. Kept as printed.',
      },
      {
        title: 'Its own app',
        body: 'The doc says <code>provideGenerativeUI</code> must be in the root providers. Putting it in this app’s root would change every other page, so the page runs as a separate Angular app with its own runtime.',
      },
    ],
  },

  // ADDED (2026-12-08, owner's request): Components and surfaces sub-pages, each its own root in frontend-genui/.
  '/generative-ui/components/surfaces': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/surfaces) and send <em>Show me three cheap running shoes in the featured products area</em>.',
    panels: [
      {
        heading: 'Surfaces (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/surfaces/featured-products.component.ts',
          '../frontend-genui/src/app/components/surfaces/app.config.ts',
          '../frontend-genui/src/app/components/surfaces/page.ts',
          '../frontend-genui/src/app/components/surfaces/snippets.ts',
          '../frontend-genui/src/app/components/surfaces/shop-ui.ts',
          '../frontend-genui/src/app/components/surfaces/product-row.component.ts',
          '../frontend-genui/src/app/components/surfaces/product.ts',
          '../frontend-genui/src/app/components/surfaces/my-fallback.ts',
        ],
      },
    ],
  },

  '/generative-ui/components/catalogs': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/catalogs) and send <em>Show me three running shoes as product cards in a grid</em>.',
    panels: [
      {
        heading: 'Catalogs (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/catalogs/shop-ui.ts',
          '../frontend-genui/src/app/components/catalogs/app.config.ts',
          '../frontend-genui/src/app/components/catalogs/snippets.ts',
        ],
      },
    ],
  },

  '/generative-ui/components/standard-catalog': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/standard-catalog) and send <em>Make up three SaaS plans (Starter, Team, Enterprise) and compare them in a table</em>.',
    panels: [
      {
        heading: 'Standard catalog (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/standard-catalog/app.config.ts',
          '../frontend-genui/src/app/components/standard-catalog/omit.ts',
          '../frontend-genui/src/app/components/standard-catalog/overrides.ts',
          '../frontend-genui/src/app/components/standard-catalog/snippets.ts',
        ],
      },
    ],
  },

  '/generative-ui/components/state-and-actions': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/state-and-actions) and send <em>Show a product card for the Trail Runner shoe, product id tr-1</em>.',
    panels: [
      {
        heading: 'State and actions (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/state-and-actions/shop-ui.ts',
          '../frontend-genui/src/app/components/state-and-actions/product-card.component.ts',
          '../frontend-genui/src/app/components/state-and-actions/cart-actions.component.ts',
          '../frontend-genui/src/app/components/state-and-actions/shop-ui.state.ts',
          '../frontend-genui/src/app/components/state-and-actions/snippets.ts',
          '../frontend-genui/src/app/components/state-and-actions/cart.store.ts',
        ],
      },
    ],
  },

  '/generative-ui/components/theming': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/theming) and send <em>Show a card with a title, a short paragraph and a primary button</em>.',
    panels: [
      {
        heading: 'Theming (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/theming/app.config.ts',
          '../frontend-genui/src/app/components/theming/themes.ts',
          '../frontend-genui/src/app/components/theming/theme.ts',
          '../frontend-genui/src/app/components/theming/page.ts',
        ],
      },
    ],
  },

  '/generative-ui/components/transports': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/transports) and send <em>Make up three SaaS plans (Starter, Team, Enterprise) and compare them in a table</em>.',
    panels: [
      {
        heading: 'Transports (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/transports/app.config.ts',
          '../frontend-genui/src/app/components/transports/runtime-snippet.ts',
        ],
      },
    ],
  },

  '/generative-ui/components/markdown-mode': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/markdown-mode) and send <em>Give me a plan estimate I can play with: a seat slider and the monthly price</em>.',
    panels: [
      {
        heading: 'Markdown mode (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/markdown-mode/app.config.ts',
        ],
      },
    ],
  },

  '/generative-ui/components/from-a2ui': {
    tryIt:
      'Open the demo (it opens <code>frontend-genui/</code> on :4381/from-a2ui) and send <em>Show the flight from SFO to JFK: the two airports with an arrow between them</em>.',
    panels: [
      {
        heading: 'Adopt from A2UI (Angular tab)',
        body: 'The page’s Angular snippets, verbatim; <code>ADDED:</code> / <code>CHANGED:</code> lines mark the wiring. Runtime: this repo’s own (:8600, Deep Agent), as the React harness does.',
        sources: [
          '../frontend-genui/src/app/components/from-a2ui/before-catalog.ts',
          '../frontend-genui/src/app/components/from-a2ui/after-catalog.ts',
          '../frontend-genui/src/app/components/from-a2ui/before.config.ts',
          '../frontend-genui/src/app/components/from-a2ui/after.config.ts',
          '../frontend-genui/src/app/components/from-a2ui/runtime-snippets.ts',
          '../frontend-genui/src/app/components/from-a2ui/renderers.ts',
        ],
      },
    ],
  },

  '/shared-state': {
    tryIt:
      'Open the demo. Click <strong>Mark high priority</strong>, then ask the agent <em>What is the current priority?</em><br><strong>Pass:</strong> the label reads “Priority: high” and the agent answers “high”.',
    panels: [
      {
        heading: 'Read agent state',
        sources: ['src/app/features/shared-state/workspace.component.ts'],
      },
    ],
  },

  '/shared-state/rendering-in-app': NO_PAGE,

  '/shared-state/agent-readonly': {
    tryIt:
      'Open the demo and ask <em>What is my name, my timezone, and the selected record?</em> Click <strong>Use London time</strong> and ask again.<br><strong>Pass:</strong> “Ada”, America/Los_Angeles, record-42 — then Europe/London.',
    panels: [
      {
        heading: 'Send read-only application context',
        sources: ['src/app/features/agent-readonly/account-context.component.ts'],
      },
      {
        heading: 'Bind context in a template',
        sources: [
          'src/app/features/agent-readonly/selection-context.component.ts',
        ],
      },
    ],
  },

  '/human-in-the-loop': {
    tryIt:
      'Open the demo and ask <em>Delete my account — ask for my approval first.</em><br><strong>Pass:</strong> the approval card appears in the chat and the run waits; click Approve and the agent continues with <code>{ approved: true }</code>.',
    panels: [
      {
        heading: 'Register a decision tool',
        sources: [
          'src/app/features/hitl/approval-card.component.ts',
          'src/app/features/hitl/approval-tools.service.ts',
        ],
      },
      {
        heading: 'Place the decision UI',
        body: 'Harness code: the owner that provides and injects the service.',
        sources: ['src/app/features/hitl/approval-chat.component.ts'],
      },
    ],
  },

  '/human-in-the-loop/useInterrupt': {
    tryIt:
      'Open the demo and chat.<br><strong>Expected:</strong> the panel above the chat never appears — the DeepAgents graph emits no interrupt. A backend that calls LangGraph <code>interrupt()</code> would show it.',
    panels: [
      {
        heading: 'Handle an interrupt with a typed controller',
        sources: [
          'src/app/features/use-interrupt/interrupt-panel.component.ts',
        ],
      },
    ],
    notes: [
      {
        title: 'One controller per decision',
        body: 'The demo mounts only this controller, not <code>store().interruptController</code>, per the page’s warning about two UIs resuming the same interrupt.',
      },
    ],
  },

  '/human-in-the-loop/headless': {
    tryIt:
      'Open the demo and chat with the ticketing agent.<br><strong>Expected:</strong> no approval section ever renders — the DeepAgents graph emits no interrupt.',
    panels: [
      {
        heading: 'Handle an interrupt from the store',
        sources: [
          'src/app/features/headless-interrupts/ticket-approval.component.ts',
        ],
      },
    ],
  },

  '/human-in-the-loop/governed-actions': NO_PAGE,

  '/multi-agent/subagents': {
    quotedOpen: true,
    notes: [
      {
        title: 'Not available for LangChain DeepAgents yet',
        tone: 'warn',
        body: 'The page opens with that banner. Its only code is an Angular excerpt from the Showcase: class members that call <code>readDelegations</code>, <code>subAgentRendererConfig</code>, and a <code>SubAgentName</code> type the page never defines, and the backend half (the research, writing, and critique agents) is not shown at all. Nothing here can be mounted.',
      },
    ],
  },

  '/server-tools': { quotedOpen: true, notes: [BUILT_IN_AGENT_NOTE] },
  '/mcp-servers': { quotedOpen: true, notes: [BUILT_IN_AGENT_NOTE] },
  '/model-selection': { quotedOpen: true, notes: [BUILT_IN_AGENT_NOTE] },
  '/advanced-configuration': {
    quotedOpen: true,
    notes: [
      BUILT_IN_AGENT_NOTE,
      {
        title: 'A React sample on an Angular page',
        tone: 'warn',
        body: '“Overridable properties” shows the frontend half as <code>&lt;CopilotKitProvider properties={…}&gt;</code> — React. The page gives no Angular form of it.',
      },
    ],
  },

  '/backend/copilot-runtime': {
    panels: [
      {
        heading: 'The runtime that runs',
        body: '<code>CopilotRuntime</code> and <code>InMemoryAgentRunner</code> from <code>/v2</code>, as in “Setting up the runtime”. The handler is <code>createCopilotNodeListener</code> because Angular has no server route for the page’s Next.js handler.',
        sources: ['server.ts'],
      },
    ],
    notes: [
      {
        title: 'The DeepAgents adapter is undocumented',
        tone: 'warn',
        body: 'The quickstart sends you here for the selected backend’s “runtime adapter, credentials, and server command”. This page shows only <code>BuiltInAgent</code> and <code>HttpAgent</code>. <code>LangGraphAgent</code> from <code>@copilotkit/runtime/langgraph</code> is kept from the previous docs, and its type is marked <code>@deprecated</code> in 1.87.1.',
      },
      {
        title: 'Agent keys',
        body: 'Per “Which name identifies an agent”, the frontend may only ask for a key of <code>agents</code>. The doc snippets use <code>default</code>, <code>support</code>, <code>ticketing</code>, and <code>research-agent</code>; each is registered against the same graph. Check them with <code>curl -s http://localhost:8200/api/copilotkit/info</code>.',
      },
    ],
  },

  '/backend/runtime-endpoints': {
    panels: [
      {
        heading: 'Probing the runtime with curl',
        body: 'This runtime is multi-route, at <code>http://localhost:8200/api/copilotkit</code> rather than the page’s <code>:4000</code>. <code>curl -s http://localhost:8200/api/copilotkit/info</code> should list five agents. The Introduction route runs the same probe from the browser.',
      },
    ],
    notes: [
      {
        title: 'Enable AG-UI Streams routes — quoted, not mounted',
        tone: 'warn',
        body: 'The Intelligence steps construct <code>CopilotKitIntelligence</code> from <code>CPK_INTELLIGENCE_API_KEY</code> and pass an <code>identifyUser</code> that calls <code>authenticateApplicationUser(request)</code> — a function the page never defines. Mounting it as published fails every request. It also cannot be combined with the explicit <code>runner</code> the Copilot Runtime page sets up.',
      },
    ],
    quotedOpen: true,
  },

  '/backend/custom-agent': {
    quotedOpen: true,
    notes: [
      {
        title: 'Factory mode is BuiltInAgent',
        body: 'Every sample constructs <code>new BuiltInAgent({ type, factory })</code> and imports <code>ai</code> and <code>@ai-sdk/openai</code>, or <code>@tanstack/ai</code>. None is installed here, and the DeepAgents graph does not go through BuiltInAgent. Quoted, not mounted.',
      },
    ],
  },

  '/backend/custom-ag-ui-agent': {
    tryIt:
      'Open the demo and send <em>hello</em>.<br><strong>Pass:</strong> the agent replies <em>You said: hello</em>, with no model and no LangGraph server involved.',
    panels: [
      {
        heading: 'A minimal agent',
        sources: ['runtime/echo-agent.ts'],
      },
      {
        heading: 'Register it in the runtime',
        body: 'Registered as <code>echo</code> rather than the page’s <code>default</code>, so every other route keeps the DeepAgents graph.',
        sources: ['server.ts'],
      },
    ],
    notes: [
      {
        title: 'Install',
        body: 'The page says <code>@ag-ui/client</code> must be the version <code>@copilotkit/runtime</code> depends on, so <code>npm ls @ag-ui/client</code> shows one deduped copy. Installed at <code>1.0.2</code> for that reason — at <code>1.0.4</code> the runtime rejected both <code>EchoAgent</code> and <code>LangGraphAgent</code> as not assignable to its <code>AbstractAgent</code>.',
      },
    ],
  },

  '/backend/agent-runner': {
    panels: [
      {
        heading: 'Choosing a runner',
        body: 'This runtime passes <code>new InMemoryAgentRunner()</code> explicitly, with default limits. History is lost on restart.',
        sources: ['server.ts'],
      },
    ],
    quotedOpen: true,
  },

  '/backend/ag-ui': {
    tryIt:
      'Open the demo with devtools open and send a message.<br><strong>Pass:</strong> the message count rises, “Agent is running…” shows during the run, and the console logs <em>Streaming text:</em> lines.',
    panels: [
      {
        heading: 'Accessing your agent with injectAgentStore',
        sources: ['src/app/features/ag-ui/agent-status.component.ts'],
      },
      {
        heading: 'Subscribing to AG-UI events',
        sources: ['src/app/features/ag-ui/agent-events.component.ts'],
      },
    ],
  },
};

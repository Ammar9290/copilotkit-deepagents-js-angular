/**
 * The nav, every route header, the demo links, and the README status table all
 * read from here, so a doc page and its implementation status are described
 * exactly once.
 *
 * Groups mirror the sidebar at https://docs.copilotkit.ai/angular/deepagents.
 * Each route's `path` is its doc slug, so a doc URL and its route read the
 * same. The Built-in Agent pages are the one exception to the prefix: the docs
 * serve them under /angular, not /angular/deepagents.
 */

/**
 * There is exactly one doc-sync date in this repo, and it is not here: it is
 * `syncedAt` in `doc-snapshot/manifest.json`, written every time the sync
 * button runs. `/doc-sync` is the single place that answers "how current are
 * these docs".
 */
export const DOCS_ROOT = 'https://docs.copilotkit.ai/angular/deepagents';

/**
 * working     — implemented and exercisable against the local stack.
 * partial     — implemented, but something outside this repo limits it
 *               (a premium license, a backend that never emits the event).
 * reference   — intentionally not a live feature; notes and quoted code only.
 * broken      — the documented code cannot work as published against this stack.
 * not-started — no doc page exists to implement.
 */
export type RouteStatus =
  | 'working'
  | 'partial'
  | 'reference'
  | 'broken'
  | 'not-started';

export interface RouteMeta {
  /** App route path. */
  path: string;
  /** Nav label. */
  title: string;
  /** Doc page this route tests, relative to docs.copilotkit.ai. */
  docPath: string;
  /** One-line description in our own words. */
  summary: string;
  status: RouteStatus;
  /** Shown in the route header when the status is not plain "working". */
  statusNote?: string;
  /** Feature requires a CopilotKit Intelligence license. */
  premium?: boolean;
  /**
   * This route owns a live interactive surface, which lives at `<path>/demo`
   * rather than on the page itself. The doc route keeps the explanation and the
   * source; the demo route is chrome-free so it can be screen-recorded alone.
   */
  hasDemo?: boolean;
}

/** Where a route's interactive demo lives, if it has one. */
export function demoPath(route: RouteMeta): string | undefined {
  if (!route.hasDemo) return undefined;
  return route.path === '/' ? '/demo' : `${route.path}/demo`;
}

export interface NavGroup {
  title: string;
  routes: RouteMeta[];
}

const QUOTED =
  'Built-in Agent page. It configures BuiltInAgent, and this stack’s agents are the DeepAgents graph, so the code is quoted, not mounted.';

export const NAV: NavGroup[] = [
  {
    title: 'Getting Started',
    routes: [
      {
        path: '/',
        title: 'Introduction',
        docPath: '/angular/deepagents',
        summary:
          'What this harness covers, how the processes fit together, and a live connection check.',
        status: 'reference',
        statusNote: 'Landing page — orientation and a live connection check.',
      },
      {
        path: '/quickstart',
        hasDemo: true,
        title: 'Quickstart',
        docPath: '/angular/deepagents/quickstart',
        summary:
          'The package stylesheet, provideCopilotKit pointed at the runtime, and one copilot-chat on the default agent.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Chat',
    routes: [
      {
        path: '/prebuilt-components',
        hasDemo: true,
        title: 'Prebuilt Components',
        docPath: '/angular/deepagents/prebuilt-components',
        summary:
          'An inline CopilotChat on the support agent, plus CopilotPopup and a docked CopilotSidebar with two-way open bindings.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/css',
        hasDemo: true,
        title: 'Custom Look and Feel',
        docPath: '/angular/deepagents/custom-look-and-feel/css',
        summary:
          'Scoped CSS on the stable copilotKitUserMessage and copilotKitAssistantMessage classes.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/slots',
        hasDemo: true,
        title: 'Slots (Subcomponents)',
        docPath: '/angular/deepagents/custom-look-and-feel/slots',
        summary:
          'A standalone component passed to assistantMessageComponent replaces every assistant message.',
        status: 'working',
      },
      {
        path: '/custom-look-and-feel/headless-ui',
        hasDemo: true,
        title: 'Fully Headless UI',
        docPath: '/angular/deepagents/custom-look-and-feel/headless-ui',
        summary:
          'A transcript and composer rendered by hand from injectAgentStore, run through CopilotKitCore.runAgent.',
        status: 'working',
        statusNote:
          'The guide renders every message in store().messages() with no role filter, so the system and tool messages the LangGraph graph carries can print into the transcript. Kept as published.',
      },
    ],
  },
  {
    title: 'Threads',
    routes: [
      {
        path: '/prebuilt-components/copilot-threads-drawer',
        hasDemo: true,
        title: 'Threads Drawer',
        docPath: '/angular/deepagents/prebuilt-components/copilot-threads-drawer',
        summary:
          'CopilotThreadsDrawer and a copilot-chat under one provideCopilotChatConfiguration.',
        status: 'partial',
        premium: true,
        statusNote:
          'The drawer reads the platform threads license feature. This runtime runs without Intelligence, so the drawer renders its locked state — the documented result here.',
      },
      {
        path: '/headless-threads',
        hasDemo: true,
        title: 'Headless Threads',
        docPath: '/angular/deepagents/headless-threads',
        summary:
          'A custom thread list on injectThreads, and copilot-chat resumed through its threadId input.',
        status: 'partial',
        premium: true,
        statusNote:
          'Without Intelligence the list stays empty. The guide’s select() only logs the id, so picking a thread does not switch the chat — kept as published.',
      },
    ],
  },
  {
    title: 'Basics',
    routes: [
      {
        path: '/frontend-tools',
        hasDemo: true,
        title: 'Frontend Tools',
        docPath: '/angular/deepagents/frontend-tools',
        summary:
          'The change_background browser tool built by createBackgroundTool and registered with registerFrontendTool.',
        status: 'working',
        statusNote:
          'The guide quotes createBackgroundTool without its imports, BackgroundToolArgs type, or resolveGradient helper; those are filled in so it compiles.',
      },
    ],
  },
  {
    title: 'Generative UI',
    routes: [
      {
        path: '/generative-ui',
        title: 'Overview',
        docPath: '/angular/deepagents/generative-ui',
        summary:
          'The table of generative UI paths. Only the two “Controlled” pages are tracked here.',
        status: 'reference',
      },
      {
        path: '/generative-ui/tool-based',
        hasDemo: true,
        title: 'Components as Tools',
        docPath: '/angular/deepagents/generative-ui/tool-based',
        summary:
          'registerComponent exposes IncidentCardComponent as the show_incident tool — no handler, no agent change.',
        status: 'working',
      },
      {
        path: '/generative-ui/tool-rendering',
        hasDemo: true,
        title: 'Tool Call Rendering',
        docPath: '/angular/deepagents/generative-ui/tool-rendering',
        summary:
          'WeatherCardComponent rendered for getWeather, once as a frontend tool and once as a render-only registration.',
        status: 'broken',
        statusNote:
          'The frontend tool’s handler fetches /api/weather, which nothing in this stack serves. The render-only variant matches by name, and the DeepAgents graph’s tool is get_weather(location), not getWeather(city), so the card never renders for it.',
      },
      // ADDED (2026-12-08, owner's request): the React docs page carries an Angular tab; built from that tab
      // as its own app (frontend-genui/, ng serve :4381, runtime server.ts :8603). The demo route redirects there.
      {
        path: '/generative-ui/components',
        hasDemo: true,
        title: 'Components and surfaces',
        docPath: '/deepagents/generative-ui/components',
        summary:
          'provideGenerativeUI({ ui: standardUI }) in the root providers: the agent renders standard components (tables, charts, maps) in the chat, on the doc’s own BuiltInAgent + TanStack AI runtime.',
        status: 'broken',
        statusNote:
          'npx tsx server.ts does not start in an Angular app (@tanstack/ai is ESM-only: ERR_PACKAGE_PATH_NOT_EXPORTED), and run as ESM every run fails with “chat() needs a threadId” (FINDINGS.md #7).',
      },
      // ADDED (2026-12-08, owner's request): the Components and surfaces sub-pages (React docs pages, Angular tab),
      // each its own root in frontend-genui/ (:4381/<sub>) on this repo's runtime + Deep Agent (:8600).
      {
        path: '/generative-ui/components/surfaces',
        hasDemo: true,
        title: 'Surfaces',
        docPath: '/deepagents/generative-ui/components/surfaces',
        summary:
          'The FeaturedProducts page target (<copilot-generative-ui-surface id="featured">, ProductGrid/ProductCard only) and a sidebar-notes target beside the chat, under the page’s errorFallback config.',
        status: 'broken',
        statusNote:
          'Asked for cheap running shoes, the agent says it has no product catalog and renders nothing in the target (3 of 4 runs): no page gives it product data (FINDINGS.md #8).',
      },
      {
        path: '/generative-ui/components/catalogs',
        hasDemo: true,
        title: 'Catalogs',
        docPath: '/deepagents/generative-ui/components/catalogs',
        summary:
          'The page’s acme/shop@1 catalog (ProductGrid with a children slot, ProductCard) in provideGenerativeUI.',
        status: 'working',
      },
      {
        path: '/generative-ui/components/standard-catalog',
        hasDemo: true,
        title: 'Standard catalog',
        docPath: '/deepagents/generative-ui/components/standard-catalog',
        summary:
          'standardUI as it is, the omit copy (no Map/Video/HtmlView), and the overrides copy (MyCard for Card), a tab each.',
        status: 'working',
      },
      {
        path: '/generative-ui/components/state-and-actions',
        hasDemo: true,
        title: 'State and actions',
        docPath: '/deepagents/generative-ui/components/state-and-actions',
        summary:
          'The functions catalog (addToCart + ProductCard onAddToCart) with CartActions’ registerGenerativeUIFunction handler.',
        status: 'working',
      },
      {
        path: '/generative-ui/components/theming',
        hasDemo: true,
        title: 'Theming',
        docPath: '/deepagents/generative-ui/components/theming',
        summary:
          'standardUI with the page’s theme, its dark-mode theme, its mapStyle theme and its .a2ui-surface CSS rule, a tab each.',
        status: 'working',
      },
      {
        path: '/generative-ui/components/transports',
        hasDemo: true,
        title: 'Transports',
        docPath: '/deepagents/generative-ui/components/transports',
        summary:
          'provideGenerativeUI with the tool transport, the markdown transport, and agentIds: ["shop"], a tab each.',
        status: 'working',
      },
      {
        path: '/generative-ui/components/markdown-mode',
        hasDemo: true,
        title: 'Markdown mode',
        docPath: '/deepagents/generative-ui/components/markdown-mode',
        summary:
          'provideGenerativeUI({ ui: standardUI, transport: "markdown" }) and its sendContext: false variant, a tab each.',
        status: 'working',
      },
      {
        path: '/generative-ui/components/from-a2ui',
        hasDemo: true,
        title: 'Adopt from A2UI',
        docPath: '/deepagents/generative-ui/components/from-a2ui',
        summary:
          'The page’s Before (a2ui: { catalog }) and After (provideGenerativeUI({ ui: appUI })) providers with their catalogs, a tab each.',
        status: 'broken',
        statusNote:
          'Both catalogs use z, Airport and Arrow, never imported or defined: TS2304 under ng serve, ReferenceError at boot past it (FINDINGS.md #9).',
      },
    ],
  },
  {
    title: 'Shared state',
    routes: [
      {
        path: '/shared-state',
        hasDemo: true,
        title: 'Shared State',
        docPath: '/angular/deepagents/shared-state',
        summary:
          'WorkspaceComponent reads state through store().state() and writes it with agent.setState.',
        status: 'working',
      },
      {
        path: '/shared-state/rendering-in-app',
        title: 'Render agent state in your app',
        docPath: '/angular/deepagents/shared-state/rendering-in-app',
        summary: 'Requested section with no Angular + DeepAgents doc page.',
        status: 'not-started',
        statusNote:
          'The URL redirects to /angular/deepagents/shared-state and its .md returns 404, so there is no doc code to implement.',
      },
      {
        path: '/shared-state/agent-readonly',
        hasDemo: true,
        title: 'Agent Read-Only Context',
        docPath: '/angular/deepagents/shared-state/agent-readonly',
        summary:
          'connectAgentContext with a signal accessor, and the CopilotKitAgentContext directive bound in a template.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Human-in-the-loop',
    routes: [
      {
        path: '/human-in-the-loop',
        hasDemo: true,
        title: 'HITL Overview',
        docPath: '/angular/deepagents/human-in-the-loop',
        summary:
          'The requestApproval decision tool registered with registerHumanInTheLoop and rendered by ApprovalCardComponent.',
        status: 'working',
      },
      {
        path: '/human-in-the-loop/useInterrupt',
        hasDemo: true,
        title: 'Pausing the Agent for Input',
        docPath: '/angular/deepagents/human-in-the-loop/useInterrupt',
        summary:
          'A typed injectInterrupt controller that resolves or cancels a backend interrupt.',
        status: 'partial',
        statusNote:
          'Mounted, but the DeepAgents graph never emits an AG-UI interrupt, so the panel stays idle.',
      },
      {
        path: '/human-in-the-loop/headless',
        hasDemo: true,
        title: 'Headless Interrupts',
        docPath: '/angular/deepagents/human-in-the-loop/headless',
        summary:
          'TicketApprovalComponent resolves an interrupt through store().interruptController on the ticketing agent.',
        status: 'partial',
        statusNote:
          'Mounted, but the DeepAgents graph never emits an AG-UI interrupt, so nothing appears.',
      },
      {
        path: '/human-in-the-loop/governed-actions',
        title: 'Governed Action Approval UI',
        docPath: '/angular/deepagents/human-in-the-loop/governed-actions',
        summary: 'Requested section with no Angular + DeepAgents doc page.',
        status: 'not-started',
        statusNote:
          'The URL redirects to /angular/deepagents/human-in-the-loop and its .md returns 404, so there is no doc code to implement.',
      },
    ],
  },
  {
    title: 'Agent capabilities',
    routes: [
      {
        path: '/multi-agent/subagents',
        title: 'Sub-agents',
        docPath: '/angular/deepagents/multi-agent/subagents',
        summary:
          'A supervisor delegating to research, writing, and critique sub-agents, with a live delegation log.',
        status: 'broken',
        statusNote:
          'The page says it is not available for LangChain DeepAgents yet. Its Angular excerpt uses helpers it never shows (readDelegations, subAgentRendererConfig, SubAgentName), so it is quoted, not mounted.',
      },
    ],
  },
  {
    title: 'Built-in Agent',
    routes: [
      {
        path: '/server-tools',
        title: 'Server Tools',
        docPath: '/angular/server-tools',
        summary: 'defineTool server tools on a BuiltInAgent.',
        status: 'reference',
        statusNote: QUOTED,
      },
      {
        path: '/mcp-servers',
        title: 'MCP Servers',
        docPath: '/angular/mcp-servers',
        summary: 'mcpServers and mcpClients on a BuiltInAgent.',
        status: 'reference',
        statusNote: QUOTED,
      },
      {
        path: '/model-selection',
        title: 'Model Selection',
        docPath: '/angular/model-selection',
        summary:
          'Model strings, provider env vars, and AI SDK model instances for a BuiltInAgent.',
        status: 'reference',
        statusNote: QUOTED,
      },
      {
        path: '/advanced-configuration',
        title: 'Advanced Configuration',
        docPath: '/angular/advanced-configuration',
        hasDemo: true, // ADDED (harness): runnable snippets on /api/copilotkit-builtin
        summary:
          'maxSteps, toolChoice, generation parameters, overridable properties, and URL downloads.',
        status: 'reference',
        statusNote:
          QUOTED +
          ' Its overridable-properties frontend sample is React (<CopilotKitProvider properties>); the page gives no Angular equivalent.',
      },
    ],
  },
  {
    title: 'Backend · Runtime',
    routes: [
      {
        path: '/backend/copilot-runtime',
        title: 'Copilot Runtime',
        docPath: '/angular/deepagents/backend/copilot-runtime',
        summary:
          'The runtime this stack runs: CopilotRuntime with an InMemoryAgentRunner, served by the Node listener.',
        status: 'partial',
        statusNote:
          'The quickstart defers the DeepAgents adapter to this page, and this page never shows one — its samples are Next.js routes and BuiltInAgent. The LangGraphAgent binding in server.ts is not documented anywhere in the new docs.',
      },
      {
        path: '/backend/runtime-endpoints',
        title: 'Runtime HTTP endpoints',
        docPath: '/angular/deepagents/backend/runtime-endpoints',
        summary:
          'The multi-route endpoints, probing /info, and the Intelligence steps for AG-UI Streams routes.',
        status: 'reference',
        statusNote:
          'The /info probe is live on the Introduction route. The Intelligence steps are quoted, not mounted: their identifyUser calls authenticateApplicationUser, which the page never defines.',
      },
      {
        path: '/backend/custom-agent',
        title: 'Use any model router',
        docPath: '/angular/deepagents/backend/custom-agent',
        summary:
          'BuiltInAgent factory mode over AI SDK, TanStack AI, or a custom fetch stream.',
        status: 'reference',
        statusNote:
          'Factory mode is a BuiltInAgent feature and needs ai / @ai-sdk/* or @tanstack/ai, none of which this stack installs. Quoted, not mounted.',
      },
      {
        path: '/backend/custom-ag-ui-agent',
        hasDemo: true,
        title: 'Write your own AG-UI agent',
        docPath: '/angular/deepagents/backend/custom-ag-ui-agent',
        summary:
          'EchoAgent subclasses AbstractAgent and is registered in the runtime as the echo agent.',
        status: 'working',
        statusNote:
          'Registered under echo, not default, so the DeepAgents graph keeps the default slot. SupportAgent needs a client the page never provides, so it is quoted, not mounted.',
      },
      {
        path: '/backend/agent-runner',
        title: 'AgentRunner and persistence',
        docPath: '/angular/deepagents/backend/agent-runner',
        summary:
          'The InMemoryAgentRunner this runtime passes explicitly, plus the SQLite and subclassing samples.',
        status: 'reference',
        statusNote:
          'The default InMemoryAgentRunner is live in server.ts. SqliteAgentRunner and the custom runner are quoted, not mounted.',
      },
      {
        path: '/backend/ag-ui',
        hasDemo: true,
        title: 'Connect AG-UI agents',
        docPath: '/angular/deepagents/backend/ag-ui',
        summary:
          'AgentStatusComponent and an AG-UI event subscription on the research-agent store.',
        status: 'working',
      },
    ],
  },
  {
    title: 'Doc Sync',
    routes: [
      {
        path: '/doc-sync',
        title: 'Doc drift',
        docPath: '/angular/deepagents',
        summary:
          'Re-fetches the markdown behind every tracked doc page and diffs it against the stored snapshot, flagging changes inside code blocks.',
        status: 'reference',
      },
    ],
  },
];

export const ALL_ROUTES: RouteMeta[] = NAV.flatMap((g) => g.routes);

export function findRoute(path: string): RouteMeta | undefined {
  return ALL_ROUTES.find((r) => r.path === path);
}

export function docUrl(route: RouteMeta): string {
  return `https://docs.copilotkit.ai${route.docPath}`;
}

export const STATUS_LABEL: Record<RouteStatus, string> = {
  working: 'Working',
  partial: 'Partial',
  reference: 'Reference',
  broken: 'Broken',
  'not-started': 'No doc page',
};

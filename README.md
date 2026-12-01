# CopilotKit + DeepAgents (TypeScript) — Angular Test Harness

A navigable test harness for the Angular + DeepAgents section of the CopilotKit docs. Every section of the doc sidebar is a route at its doc slug, and each route runs the code its page publishes — or, where that code cannot run against this stack, shows it exactly as published and says why.

Tracks: **<https://docs.copilotkit.ai/angular/deepagents>**

| | |
|---|---|
| **Frontend** | Angular 22.1 · TypeScript 6.0 · Tailwind 4 · zoneless · port **4200** |
| **Runtime** | Copilot Runtime v2 Node listener · `InMemoryAgentRunner` · port **8200** |
| **Backend** | DeepAgents graph on the LangGraph API server · port **2024** |
| **CopilotKit packages** | `@copilotkit/angular` 0.6.0 · `@copilotkit/runtime` 1.87.1 · `@copilotkit/sdk-js` 1.67.1 (backend) |
| **AG-UI packages** | `@ag-ui/client` 1.0.2 (pinned to the runtime's copy) · `@ag-ui/langgraph` 0.0.44 (bundled with the runtime) |
| **DeepAgents packages** | `deepagents` 1.12.3 · `@langchain/langgraph` 1.4.9 · `@langchain/openai` 1.5.7 |
| **Model** | `openai:gpt-4o` |

---

## Architecture

Three processes, not two.

```
Browser (Angular 22, zoneless)
  │  @copilotkit/angular — provideCopilotKit, <copilot-chat>, signal APIs
  │  http://localhost:8200/api/copilotkit   (multi-route)
  ▼
Copilot Runtime  ·  localhost:8200        ← Node, frontend/server.ts
  │  new CopilotRuntime({ agents, runner: new InMemoryAgentRunner() })
  │  default · support · ticketing · research-agent → LangGraphAgent({ deploymentUrl, graphId })
  │  echo → EchoAgent (in-process, frontend/runtime/echo-agent.ts)
  │  POST http://localhost:2024/          ← LangGraph API, streamed
  ▼
DeepAgents graph  ·  localhost:2024       ← TypeScript / LangGraph server, backend/agent.ts
  │  createDeepAgent({ model, tools, middleware }) exported as "sample_agent"
  ▼
Model  (gpt-4o)
```

- **Why the runtime is its own process.** Angular has no server route to host it, so the Copilot Runtime runs as a standalone Node process. The Copilot Runtime page's sample is a Next.js route; `server.ts` uses `createCopilotNodeListener`, the plain-Node multi-route handler the same docs name.
- **Why `LangGraphAgent`, and why it is undocumented.** The quickstart's backend step says to follow the Copilot Runtime guide "for its runtime adapter". That guide only shows `BuiltInAgent` and `HttpAgent`. The DeepAgents backend is still a LangGraph server, so `LangGraphAgent` from `@copilotkit/runtime/langgraph` is kept from the previous docs. Its type is marked `@deprecated` in 1.87.1. See Known issue #1.
- **Why five agent ids.** The frontend can only address a key of the runtime's `agents` map. Doc snippets use `default`, `support`, `ticketing`, and `research-agent`, so each is registered against the same graph and the snippets run verbatim. `echo` is the doc's `EchoAgent`, registered under its own key so the graph keeps `default`.
- **No Intelligence.** The Copilot Runtime page sets up an explicit runner, and an Intelligence runtime accepts no `runner`. Threads features therefore show their locked state. The Intelligence steps are quoted on `/backend/runtime-endpoints`.
- **`copilotkitMiddleware` is what makes the graph CopilotKit-aware.** `backend/agent.ts` passes it to `createDeepAgent`.
- **The model key never reaches the browser or the runtime.** Only the LangGraph process holds it.

---

## Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| Node.js | 22+ (the quickstart's minimum; built on 24.19.0) | `backend/langgraph.json` pins `node_version: "20"` for deployment. |
| npm | 10+ | Or pnpm/yarn. |
| Angular CLI | 22 | The quickstart pins `@angular/cli@22`. |
| OpenAI API key | — | **Required.** `agent.ts` uses `openai:gpt-4o`. |

`@angular/cdk` must share your Angular major version (`@angular/cdk@^22`).

---

## Setup

```bash
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
echo 'OPENAI_API_KEY=sk-...' > backend/.env
```

`backend/langgraph.json` declares `"env": ".env"`, so the LangGraph CLI loads `backend/.env`. The runtime script loads `frontend/.env` with `node --env-file`, so that file must exist (it may be empty).

### Environment variables

| Variable | Read by | What it does |
|---|---|---|
| `OPENAI_API_KEY` | agent (`backend/.env`) | **Required.** The model key. |
| `DEEPAGENTS_DEPLOYMENT_URL` | runtime (`frontend/.env`) | Where the runtime finds the LangGraph server. Defaults to `http://localhost:2024`. |
| `DEEPAGENTS_GRAPH_ID` | runtime | Which graph to run. Defaults to `sample_agent`, the key in `backend/langgraph.json`. |
| `PORT` | runtime | Runtime port. Defaults to `8200`. |
| `COPILOTKIT_TELEMETRY_DISABLED` | runtime | Opt out of anonymous runtime telemetry. |

> `runtimeUrl` is `http://localhost:8200/api/copilotkit` in `frontend/src/app/app.config.ts`, verbatim from the quickstart. If you change `PORT`, change that too.

---

## Running the project

**Terminal 1 — the DeepAgents graph:**

```bash
cd backend
npx @langchain/langgraph-cli dev --no-browser
```

**Terminal 2 — the runtime and the app together:**

```bash
cd frontend
npm run dev
```

Success looks like:

```
[runtime] Copilot Runtime listening at http://localhost:8200/api/copilotkit
[runtime] DeepAgents graph "sample_agent" at http://localhost:2024
[angular]   ➜  Local:   http://localhost:4200/
```

`npm run runtime` and `npm start` run the two halves separately. Open **<http://localhost:4200>**.

### Verifying the stack

The Introduction route (`/`) probes both backends. From a shell:

```bash
curl -s http://localhost:8200/api/copilotkit/info   # five agents: default, support, ticketing, research-agent (LangGraphAgent), echo (EchoAgent)
curl -s http://localhost:2024/ok                    # {"ok":true}
```

The `echo` agent needs no model and no LangGraph server, which makes it the quickest end-to-end check of the runtime alone:

```bash
curl -s -N -X POST http://localhost:8200/api/copilotkit/agent/echo/run \
  -H 'content-type: application/json' \
  -d '{"threadId":"t1","runId":"r1","messages":[{"id":"m1","role":"user","content":"hello"}],"tools":[],"context":[],"state":{},"forwardedProps":{}}'
# … TEXT_MESSAGE_CONTENT … "delta":"You said: hello" … RUN_FINISHED
```

### Building for production

```bash
cd frontend
npm run build                 # → dist/frontend
npm run serve:ssr:frontend
```

`gen:sources` runs as a `prestart` / `prebuild` step. It does two things:

1. `scripts/extract-doc-samples.ts` copies every fenced code block out of `doc-snapshot/pages/*.md` into `frontend/doc-samples/<doc-slug>/`. The only edit is removing the docs site's `[!code highlight]` markers.
2. `scripts/generate-sources.ts` reads the implementation files, `runtime/`, and `doc-samples/` into `src/app/lib/generated-sources.ts`, so the code shown on a route is byte-identical to the code on disk.

---

## What to expect

Every route shows a status badge, a link to its doc page, the source that runs, and every code block quoted from the doc page. Routes with a live feature also have **`<route>/demo`**, a chrome-free page with just the running feature.

| Status | Meaning |
|---|---|
| **Working** | Implemented and exercisable against the local stack. |
| **Partial** | Implemented, but something outside this repo limits it (no Intelligence license, a backend that never emits the event). |
| **Reference** | Not a live feature; notes and quoted code only. |
| **Broken** | The documented code cannot work as published against this stack. Left as published. |
| **No doc page** | Requested section with no Angular + DeepAgents page. |

| Group | Route | Status | Quick check |
|---|---|---|---|
| Getting Started | `/` | Reference | Two green dots in the connection panel. |
| | `/quickstart` | Working | *Can you tell me a joke?* streams back as markdown. |
| Chat | `/prebuilt-components` | Working | Inline chat on `support`, popup launcher, *Open sidebar*. |
| | `/custom-look-and-feel/css` | Working | Messages render blue / pale blue. |
| | `/custom-look-and-feel/slots` | Working | Replies render as an "Assistant" article. |
| | `/custom-look-and-feel/headless-ui` | Working | Hand-built transcript; extra system/tool entries are expected (Known issue #6). |
| Threads | `/prebuilt-components/copilot-threads-drawer` | Partial | Drawer shows its locked state. |
| | `/headless-threads` | Partial | Empty list; selecting only logs (Known issue #7). |
| Basics | `/frontend-tools` | Working | *Change the background to a sunset gradient.* |
| Generative UI | `/generative-ui` | Reference | Overview table. |
| | `/generative-ui/tool-based` | Working | *Show me incident INC-4711, severity sev2.* |
| | `/generative-ui/tool-rendering` | Broken | Known issues #3 and #4. |
| Shared state | `/shared-state` | Working | *Mark high priority*, then ask for the priority. |
| | `/shared-state/rendering-in-app` | No doc page | Known issue #8. |
| | `/shared-state/agent-readonly` | Working | Ask for your name, timezone, and selected record. |
| Human-in-the-loop | `/human-in-the-loop` | Working | Ask it to delete your account with approval. |
| | `/human-in-the-loop/useInterrupt` | Partial | Panel stays idle (Known issue #5). |
| | `/human-in-the-loop/headless` | Partial | Nothing renders (Known issue #5). |
| | `/human-in-the-loop/governed-actions` | No doc page | Known issue #8. |
| Agent capabilities | `/multi-agent/subagents` | Broken | Known issue #9. |
| Built-in Agent | `/server-tools` · `/mcp-servers` · `/model-selection` · `/advanced-configuration` | Reference | Known issue #10. |
| Backend · Runtime | `/backend/copilot-runtime` | Partial | Known issue #1. |
| | `/backend/runtime-endpoints` | Reference | `curl …/info`; Known issue #2. |
| | `/backend/custom-agent` | Reference | Factory mode, quoted (Known issue #10). |
| | `/backend/custom-ag-ui-agent` | Working | Send *hello* → *You said: hello*. |
| | `/backend/agent-runner` | Reference | `InMemoryAgentRunner` in `server.ts`. |
| | `/backend/ag-ui` | Working | Message count rises; console logs streaming text. |
| — | `/status` · `/doc-sync` | — | Status table; doc drift. |

---

## Known issues / doc-vs-implementation discrepancies

Nothing below is patched. The code is kept as published and the issue is recorded here and on the route.

**1. No documented DeepAgents runtime adapter.** The quickstart defers "the selected backend's runtime adapter, credentials, and server command" to Copilot Runtime, and that page has none for DeepAgents. `server.ts` keeps `LangGraphAgent` from the previous docs. Affects `/backend/copilot-runtime`.

**2. The Intelligence setup is not self-contained.** "Enable AG-UI Streams routes" passes an `identifyUser` that calls `authenticateApplicationUser(request)`, which the page never defines, and an Intelligence runtime rejects the explicit `runner` the Copilot Runtime page sets up. Quoted, not mounted. Affects `/backend/runtime-endpoints`, and is why the threads routes are locked.

**3. `/api/weather` does not exist.** The Tool Call Rendering frontend tool fetches `/api/weather?city=…`. Nothing serves it, so on `ng serve` the SSR server answers with the app's HTML and the weather card shows that as its result.

**4. The weather tool name does not match the agent.** `registerRenderToolCall({ name: "getWeather" })` matches by exact name; `backend/agent.ts` declares `get_weather(location)`. The tool runs and the agent answers in plain text, with no card.

**5. The DeepAgents graph never interrupts.** Both interrupt routes are mounted and correct, but `backend/agent.ts` emits no AG-UI interrupt or `on_interrupt` event, so they stay idle.

**6. The headless transcript has no role filter.** The Headless UI template renders all of `store().messages()`. The LangGraph graph carries system and tool messages, including the app context `copilotkitMiddleware` injects, so they print into the transcript.

**7. The headless thread list does not switch threads.** Its `select()` only `console.log`s the id. The doc says to bind it to `threadId` but does not show how.

**8. Two requested sections have no page.** *Render agent state in your app* (`/angular/deepagents/shared-state/rendering-in-app`) and *Governed Action Approval UI* (`/angular/deepagents/human-in-the-loop/governed-actions`) redirect to their parent pages, and their `.md` returns 404. Doc sync keeps tracking both URLs.

**9. Sub-agents is not available for DeepAgents.** The page says so itself. Its Angular excerpt calls `readDelegations` and `subAgentRendererConfig` and uses a `SubAgentName` type, none of which it defines.

**10. Built-in Agent and factory-mode pages target `BuiltInAgent`.** Server Tools, MCP Servers, Model Selection, Advanced Configuration, and *Use any model router* (factory mode) all construct a `BuiltInAgent`, mostly with placeholders (`search`, `db`, `example.com` MCP servers) and packages this stack does not install (`ai`, `@ai-sdk/*`, `@tanstack/ai`). Advanced Configuration's frontend sample for overridable properties is React (`<CopilotKitProvider properties>`).

**11. `@ag-ui/client` must match the runtime's copy.** At `^1.0.4`, `npm ls` showed two copies and the runtime rejected both `EchoAgent` and `LangGraphAgent` as not assignable to its `AbstractAgent`. Installed at `1.0.2`, as Write your own AG-UI agent instructs.

**12. Threads need CopilotKit Intelligence.** The Threads Drawer reads the platform `threads` license feature, and `injectThreads` lists nothing without Intelligence. The locked state is the expected result here. The runtime also logs that `GET /threads` returns 403 without `identifyUser`.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| CLI exits with a config error | Run from the wrong directory | Run `langgraph dev` inside `backend/`. |
| Graph starts, first message errors | `OPENAI_API_KEY` unset or malformed | Check `backend/.env` holds exactly one `OPENAI_API_KEY=` line. |
| `npm run runtime` exits immediately | `frontend/.env` missing | `node --env-file=.env` requires the file; create it, even empty. |
| Chat sends, nothing streams back | Runtime or graph process down | Check the Introduction route's connection panel. |
| `/info` lists agents but runs fail | LangGraph server down or on another port | `curl http://localhost:2024/ok`; set `DEEPAGENTS_DEPLOYMENT_URL`. |
| Unknown-agent error on a route | Agent id not a runtime key | Only `default`, `support`, `ticketing`, `research-agent`, `echo` exist. |
| `AbstractAgent` type errors in `server.ts` | Two `@ag-ui/client` copies | `npm ls @ag-ui/client` must show one version — Known issue #11. |
| Weather card shows HTML or never renders | Known issues #3 and #4 | Expected. |
| Chat renders unstyled | Missing stylesheet | `@import "@copilotkit/angular/styles.css";` in `frontend/src/styles.css`. |
| Quoted-code panel is empty | Samples not extracted | `npm run gen:sources` from `frontend/`. |

---

## Doc drift detection

`/doc-sync` keeps this repo honest about the docs it mirrors. **Sync docs now** fetches the markdown source behind every tracked doc page (28 live pages plus the two 404 URLs), diffs each against the copy stored in `doc-snapshot/`, replaces that copy, and reports what moved — ranked by whether the change can break an implementation.

Pages are fetched by appending `.md` to their URL; every response must be `text/markdown`, and a run commits all pages or none.

| Level | Trigger |
|---|---|
| **High** | a changed line inside a fenced code block, a changed fence count, or a page that now 404s |
| **Medium** | a changed heading, changed frontmatter `title`/`description`, or prose in the same section as changed code |
| **Low** | other prose |

`doc-snapshot/CHANGELOG.md` is written at the moment of discovery and keeps the three most recent dated entries. `syncedAt` in `doc-snapshot/manifest.json` is the one sync date.

After a sync, run `npm run gen:sources` so `doc-samples/` and the quoted-code panels follow the new snapshot.

Everything that fetches docs or touches the snapshot lives in `frontend/src/app/lib/doc-sync/` and is imported only from `frontend/src/server.ts` (the SSR server), behind `GET /api/doc-sync` and `POST /api/doc-sync/run`.

---

## Project structure

```
├── README.md
├── doc-snapshot/                   # ★ stored doc markdown — the baseline every diff is taken against
│   ├── manifest.json · CHANGELOG.md
│   └── pages/*.md
├── frontend/                       # Angular 22 app + the Copilot Runtime process
│   ├── server.ts                   # ★ CopilotRuntime, InMemoryAgentRunner, five agents → :8200
│   ├── runtime/echo-agent.ts       # ★ the doc's EchoAgent (AbstractAgent)
│   ├── doc-samples/                # GENERATED — every code block of every tracked doc page
│   ├── scripts/
│   │   ├── extract-doc-samples.ts  # doc-snapshot → doc-samples
│   │   └── generate-sources.ts     # files on disk → generated-sources.ts
│   └── src/
│       ├── styles.css              # CopilotKit stylesheet + the CSS Customization rules
│       └── app/
│           ├── app.config.ts       # ★ provideCopilotKit({ runtimeUrl })
│           ├── app.routes.ts       # routes built from nav-config
│           ├── lib/
│           │   ├── nav-config.ts   # ★ routes, doc paths, status — single source of truth
│           │   ├── sections.ts     # ★ per-route try-it, sources, and notes
│           │   └── generated-sources.ts   # GENERATED
│           ├── components/         # harness chrome
│           ├── features/           # ★ the doc code that runs, one folder per section
│           └── pages/              # section.ts (every doc route), demo-host.ts + demos.ts,
│                                   # introduction, status, doc-sync
└── backend/                        # DeepAgents graph on the LangGraph API → :2024
    ├── langgraph.json              # graphs: { sample_agent: "./agent.ts:agent" }
    └── agent.ts                    # createDeepAgent, get_weather tool, copilotkitMiddleware
```

**`features/` vs everything else.** Files under `features/` (and `runtime/echo-agent.ts`) are doc code, kept as published; each file's header comment names its doc page and every deviation. Files described there as harness code — demo wrappers, the scoped CSS host, the HITL owner component — exist only because the doc does not show that piece. Everything outside `features/` follows `frontend/AGENTS.md`.

---

## Verification status

No CI. Verified locally on Node 24.19.0:

- `npm run build` in `frontend/` ✅ (only pre-existing CommonJS bundling warnings)
- `tsc --noEmit` clean for the Angular app and for `server.ts` + `runtime/echo-agent.ts` ✅
- Runtime boots; `/api/copilotkit/info` lists `default`, `support`, `ticketing`, `research-agent` as `LangGraphAgent` and `echo` as `EchoAgent` ✅
- `POST /agent/echo/run` streams `You said: hello` ✅

**Not verified end-to-end:** a live run against the LangGraph server, and each route's demo in a browser. Both need the graph running with a valid `OPENAI_API_KEY`.

---

## References

**Getting Started** — [Quickstart](https://docs.copilotkit.ai/angular/deepagents/quickstart)

**Chat** — [Prebuilt Components](https://docs.copilotkit.ai/angular/deepagents/prebuilt-components) · [CSS Customization](https://docs.copilotkit.ai/angular/deepagents/custom-look-and-feel/css) · [Slots](https://docs.copilotkit.ai/angular/deepagents/custom-look-and-feel/slots) · [Headless UI](https://docs.copilotkit.ai/angular/deepagents/custom-look-and-feel/headless-ui) · [Threads Drawer](https://docs.copilotkit.ai/angular/deepagents/prebuilt-components/copilot-threads-drawer) · [Headless Threads](https://docs.copilotkit.ai/angular/deepagents/headless-threads) · [Frontend Tools](https://docs.copilotkit.ai/angular/deepagents/frontend-tools)

**Generative UI** — [Overview](https://docs.copilotkit.ai/angular/deepagents/generative-ui) · [Components as Tools](https://docs.copilotkit.ai/angular/deepagents/generative-ui/tool-based) · [Tool Call Rendering](https://docs.copilotkit.ai/angular/deepagents/generative-ui/tool-rendering)

**Interactivity** — [Shared State](https://docs.copilotkit.ai/angular/deepagents/shared-state) · [Agent Read-Only Context](https://docs.copilotkit.ai/angular/deepagents/shared-state/agent-readonly) · [HITL Overview](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop) · [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop/headless) · [Sub-agents](https://docs.copilotkit.ai/angular/deepagents/multi-agent/subagents)

**Built-in Agent** — [Server Tools](https://docs.copilotkit.ai/angular/server-tools) · [MCP Servers](https://docs.copilotkit.ai/angular/mcp-servers) · [Model Selection](https://docs.copilotkit.ai/angular/model-selection) · [Advanced Configuration](https://docs.copilotkit.ai/angular/advanced-configuration)

**Backend** — [Copilot Runtime](https://docs.copilotkit.ai/angular/deepagents/backend/copilot-runtime) · [Runtime HTTP endpoints](https://docs.copilotkit.ai/angular/deepagents/backend/runtime-endpoints) · [Use any model router](https://docs.copilotkit.ai/angular/deepagents/backend/custom-agent) · [Write your own AG-UI agent](https://docs.copilotkit.ai/angular/deepagents/backend/custom-ag-ui-agent) · [AgentRunner and persistence](https://docs.copilotkit.ai/angular/deepagents/backend/agent-runner) · [Connect AG-UI agents](https://docs.copilotkit.ai/angular/deepagents/backend/ag-ui)

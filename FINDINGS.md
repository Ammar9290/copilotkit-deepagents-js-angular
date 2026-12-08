# Findings: CopilotKit docs, Deep Agents (JavaScript) + Angular

Open doc defects for https://docs.copilotkit.ai/angular/deepagents (Angular pages), found by following each page verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings. Statuses come from the team QA doc ("DeepAgent Ts(Angular)"); pages it does not list take the source harness's status (QA-RULES §8a), as noted in `assignment.json`.

Stack: `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.91.0 (`@copilotkit/core` / `@copilotkit/shared` pinned to 1.91.0 by `frontend/package.json` overrides), `@ag-ui/client` 1.0.2, `@angular/core` 22.3.2 · `deepagents` 1.12.3, `@langchain/langgraph` 1.4.9, `@langchain/openai` 1.5.7, `@copilotkit/sdk-js` 1.67.1, LangGraph dev server (`@langchain/langgraph-cli`), model `openai:gpt-6-luna` · Node 24.19.0, npm 11 · Microsoft Windows 11 Pro · docs snapshot in `doc-snapshot/` (2026-11-19). CI installs npm `latest` CopilotKit / AG-UI each run.

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Shared State](https://docs.copilotkit.ai/angular/deepagents/shared-state)
**#1 Shared State does not work as published (team QA doc: ❌ Issue).**
- **Doc:** `injectAgentStore` state read/written from the app (`agent.setState({ priority: "high" })`), with the agent expected to see the updated state.
- **Result:** reported not working by the team QA run on this stack. Details to be confirmed by probe (this harness was built in FAST MODE, no probes).

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop/headless)
**#2 No documented Deep Agents (JavaScript) backend emits an interrupt, so both interrupt UIs stay idle.**
- **Doc:** a typed `injectInterrupt` controller (useInterrupt) and the `interruptController` on `injectAgentStore("ticketing")` (headless) that resolve or cancel a pending backend interrupt.
- **Result:** both mount and listen, but the `createDeepAgent` graph the pages point to never raises an AG-UI interrupt, so nothing renders (team QA doc: Pausing ❌; Headless Interrupts from the source harness).

### [Sub-Agents](https://docs.copilotkit.ai/angular/deepagents/multi-agent/subagents)
**#3 The page gives no runnable code (team QA doc: ❌ No Code).**
- **Result:** nothing an Angular + Deep Agents reader can run; no demo route.

### [Headless Threads](https://docs.copilotkit.ai/angular/deepagents/headless-threads)
**#4 injectThreads lists no conversation after a chat on agent "support": only the Ne…**
- **Result:** the CI recording failed on 2026-12-07 (run 47824924143); previously ✅, set ❌ by the owner.

### [Tool Call Rendering](https://docs.copilotkit.ai/angular/deepagents/generative-ui/tool-rendering)
**#5 The weather card never reached "complete": getWeather did not render.**
- **Result:** the CI recording failed on 2026-12-07 (run 47824924143); previously ✅, set ❌ by the owner.

### [Threads Drawer](https://docs.copilotkit.ai/angular/deepagents/prebuilt-components/copilot-threads-drawer)
**#6 The drawer list did not change after the chat.**
- **Result:** the CI recording failed on 2026-12-07 (run 47824924143); previously ✅, set ❌ by the owner.

### [Components and surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components)
**#7 The Angular tab's runtime never answers: `npx tsx server.ts` does not start in an Angular app, and `chat()` needs a threadId.**
- **Doc:** Angular tab, Step 2 `server.ts` ("Start it with `npx tsx server.ts`"): `factory: ({ input, abortController }) => { const { messages, systemPrompts, tools } = convertInputToTanStackAI(input); return chat({ adapter: openaiText("gpt-6-luna"), messages, systemPrompts: [...], tools, abortController }); }`
- **Error:** in an Angular app (its `package.json` has no `"type": "module"`), `npx tsx server.ts` exits at once: `ERR_PACKAGE_PATH_NOT_EXPORTED: No "exports" main defined in node_modules/@tanstack/ai/package.json` (`@tanstack/ai` 1.11.0 is ESM-only). Run as ESM (a harness check only, not kept), every run ends with `Agent execution failed: Error: chat() needs a threadId. Pass a non-empty string, for example the id of the conversation.`
- **Result:** the chat shows only the user message; no table renders (local probe 2/2, 2026-12-08). Same `threadId` defect as the React tab (deepagents-js/react FINDINGS.md #8).

### [Surfaces](https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces)
**#8 The page's own request, "show me cheap running shoes", renders nothing: the agent has no products to put in the target.**
- **Doc:** Angular tab, `FeaturedProducts` (`<copilot-generative-ui-surface id="featured" [ui]="shopUI" ... [components]="['ProductGrid', 'ProductCard']">`) with the Catalogs page's `shopUI`, whose ProductCard reads `description: "One product. Copy every value from a product of a tool result."`; then "Now "show me cheap running shoes" swaps the row". No page gives the agent a product tool or product data.
- **Error:** the Deep Agent answers in text, "I can't access a product catalog here, so I can't reliably show real shoes and prices in the Featured Products area. Share a product list or connect the catalog, ...", and nothing renders in the `featured` target (3 of 4 runs; one run rendered a grid of invented shoes).
- **Result:** the featured target keeps its fallback row (local probe 1/4 pass, 2026-12-08). Same gap as deepagents-js/react (its Surfaces notes: "asked for shoes, the agent said it had no product data").

### [Adopt from A2UI](https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui)
**#9 Neither Angular catalog of "Convert a custom catalog" can load: `z`, `Airport` and `Arrow` are never imported or defined.**
- **Doc:** Angular tab, "Before": `const definitions = { Airport: { props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }) }, Arrow: { props: z.object({}) } }; const renderers = { Airport, Arrow };` and "After": `components: { Airport: { component: Airport, ..., props: z.object({ code: z.string(), city: z.string() }) }, Arrow: { component: Arrow, ... } }`.
- **Error:** `ng serve` stops with `TS2304: Cannot find name 'z'` / `'Airport'` / `'Arrow'`. Past the compiler (harness `@ts-expect-error`s, so only this route breaks), the Before provider throws `ReferenceError: z is not defined` and the After provider `ReferenceError: Airport is not defined` while the app boots.
- **Result:** no chat loads on either tab (local probe 2/2 fail, 2026-12-08). Same defect as the React and Vue tabs (deepagents-js/vue FINDINGS.md #6).

## Minor notes

- Model: the doc's `openai:gpt-4o` is switched to `openai:gpt-6-luna` (user's instruction) in `backend/agent.ts`; the Advanced Configuration OpenAI snippets also run on gpt-6-luna.
- Quickstart: the backend step defers the runtime adapter to Copilot Runtime, which shows none for Deep Agents; `frontend/server.ts` binds the graph with `LangGraphAgent` (`@copilotkit/runtime/langgraph`, marked `@deprecated`).
- Tool Call Rendering: the frontend-tool handler fetches `/api/weather`, which the page never defines; `registerRenderToolCall({ name: "getWeather" })` vs the agent's `get_weather` (team QA doc still ✅). Minor: harness now serves a stub `/api/weather` (frontend/src/server.ts, ADDED) so the card completes; the doc still never defines it.
- Headless Threads: `select()` only logs the id, as published.
- Advanced Configuration: the overridable-properties frontend sample is React (`<CopilotKitProvider properties>`) on an Angular page.
- Components and surfaces sub-pages (Angular tab), fragments: the Catalogs, Standard catalog, Theming, Transports and Markdown mode snippets print bare `providers: [...]` arrays or `provideGenerativeUI(...)` lines with no imports; wrapped in an `ApplicationConfig` (`ADDED:`), and `runtimeUrl: "/api/copilotkit"` is `CHANGED:` to this repo's runtime on :8600.
- Surfaces: `FeaturedProducts` uses `Product` with no import, imports `./product-row.component` and `./shop-ui` (the Catalogs page's file) without showing them, and the error config's `MyFallback` is described but never printed; minimal ones are `ADDED:`.
- State and actions: `CartStore` (`./cart.store`) is never shown and `CartActions` is `@Component({ /* ... */ })`; a minimal store is `ADDED:` and the decorator filled in (`CHANGED:`). The page's two `src/app/shop-ui.ts` snippets (state vs functions) are two different `shopUI`s for one file; the functions one is mounted.
- Catalogs: the "Type your components" Angular snippet prints `class ProductCard` with `input()` but no `@Component`; Angular rejects it (NG8110) until a decorator is added.
- Standard catalog / Catalogs / Transports pages link to `/claude-sdk-python/...` pages from the Deep Agents docs.

## Doc drift 2026-12-02

- Quickstart is no longer linked from the sidebar or any page (`reachable: none`), dropped from recording.

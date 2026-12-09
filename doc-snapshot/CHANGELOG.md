# Doc drift changelog

What the CopilotKit docs changed under this repo, written by the sync on
`/doc-sync`. Only pages that actually moved are recorded — a sync that finds
everything unchanged writes nothing here at all.

## 2026-12-08 (Components and surfaces sub-pages)

- https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces: NEW new (+426 / -0)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs: NEW new (+564 / -0)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog: NEW new (+234 / -0)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions: NEW new (+565 / -0)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/theming: NEW new (+202 / -0)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/transports: NEW new (+140 / -0)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode: NEW new (+187 / -0)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui: NEW new (+277 / -0)

## 2026-12-08 (https://docs.copilotkit.ai/deepagents/generative-ui/components)

- https://docs.copilotkit.ai/deepagents/generative-ui/components: NEW new (+793 / -0)

## 2026-12-07

- multi-agent/subagents: MEDIUM structure, banner (+1 / -1)

## 2026-12-02

- sidebar: baseline saved (34 pages)

Holds the 3 most recent dated entries. When a change lands on a fourth
date, the oldest entry is dropped. Entries are counted, not aged, so a gap of
weeks between changes does not expire anything.

## 2026-11-19

### 19:27 UTC — 30 pages, highest severity high

**High — Introduction**

`/angular/deepagents` · routes `/`, `/doc-sync` · under “Angular”

6 code lines, 23 headings, 80 prose lines changed.

````diff
- `@copilotkit/angular` provides Angular components, directives, and services for CopilotKit. This guide gets you to a working Angular app with a chat UI backed by [Copilot Runtime](/angular/deepagents/backend/copilot-runtime). When you select an agent backend in the sidebar, the backend step below changes with it; without a selection, the guide uses CopilotKit's `BuiltInAgent`.
+ This guide takes an Angular app to a working chat UI backed by [Copilot Runtime](/angular/deepagents/backend/copilot-runtime). When you select an agent backend in the sidebar, the backend step below changes with it. Without a selection, the guide uses CopilotKit's `BuiltInAgent`.
- body="Add durable threads, inspection, and managed or self-hosted Enterprise Intelligence without changing the Angular frontend APIs in this guide."
+ body="Add threads, inspection, and cloud-hosted or self-hosted CopilotKit Intelligence without changing the Angular frontend APIs in this guide."
- ## What is CopilotKit for Angular?
+ ## Start with your coding agent [#start-with-your-coding-agent]
- CopilotKit for Angular is the first-party, signal-based Angular frontend for
- AG-UI agents and Copilot Runtime. It provides complete chat surfaces and
````

**High — Governed Action Approval UI**

`/angular/deepagents/human-in-the-loop/governed-actions` · route `/human-in-the-loop/governed-actions`

Returned 404 — the stored copy was kept.

**High — Quickstart**

`/angular/deepagents/quickstart` · route `/quickstart` · under “Angular”

6 code lines, 23 headings, 80 prose lines changed.

````diff
- `@copilotkit/angular` provides Angular components, directives, and services for CopilotKit. This guide gets you to a working Angular app with a chat UI backed by [Copilot Runtime](/angular/deepagents/backend/copilot-runtime). When you select an agent backend in the sidebar, the backend step below changes with it; without a selection, the guide uses CopilotKit's `BuiltInAgent`.
+ This guide takes an Angular app to a working chat UI backed by [Copilot Runtime](/angular/deepagents/backend/copilot-runtime). When you select an agent backend in the sidebar, the backend step below changes with it. Without a selection, the guide uses CopilotKit's `BuiltInAgent`.
- body="Add durable threads, inspection, and managed or self-hosted Enterprise Intelligence without changing the Angular frontend APIs in this guide."
+ body="Add threads, inspection, and cloud-hosted or self-hosted CopilotKit Intelligence without changing the Angular frontend APIs in this guide."
- ## What is CopilotKit for Angular?
+ ## Start with your coding agent [#start-with-your-coding-agent]
- CopilotKit for Angular is the first-party, signal-based Angular frontend for
- AG-UI agents and Copilot Runtime. It provides complete chat surfaces and
````

**High — Render agent state in your app**

`/angular/deepagents/shared-state/rendering-in-app` · route `/shared-state/rendering-in-app`

Returned 404 — the stored copy was kept.

**Info — Advanced Configuration**

`/angular/advanced-configuration` · route `/advanced-configuration`

Now tracked for the first time.

**Info — Connect AG-UI agents**

`/angular/deepagents/backend/ag-ui` · route `/backend/ag-ui`

Now tracked for the first time.

**Info — AgentRunner and persistence**

`/angular/deepagents/backend/agent-runner` · route `/backend/agent-runner`

Now tracked for the first time.

**Info — Copilot Runtime**

`/angular/deepagents/backend/copilot-runtime` · route `/backend/copilot-runtime`

Now tracked for the first time.

**Info — Write your own AG-UI agent**

`/angular/deepagents/backend/custom-ag-ui-agent` · route `/backend/custom-ag-ui-agent`

Now tracked for the first time.

**Info — Use any model router**

`/angular/deepagents/backend/custom-agent` · route `/backend/custom-agent`

Now tracked for the first time.

**Info — Runtime HTTP endpoints**

`/angular/deepagents/backend/runtime-endpoints` · route `/backend/runtime-endpoints`

Now tracked for the first time.

**Info — Custom Look and Feel**

`/angular/deepagents/custom-look-and-feel/css` · route `/custom-look-and-feel/css`

Now tracked for the first time.

**Info — Fully Headless UI**

`/angular/deepagents/custom-look-and-feel/headless-ui` · route `/custom-look-and-feel/headless-ui`

Now tracked for the first time.

**Info — Slots (Subcomponents)**

`/angular/deepagents/custom-look-and-feel/slots` · route `/custom-look-and-feel/slots`

Now tracked for the first time.

**Info — Frontend Tools**

`/angular/deepagents/frontend-tools` · route `/frontend-tools`

Now tracked for the first time.

**Info — Overview**

`/angular/deepagents/generative-ui` · route `/generative-ui`

Now tracked for the first time.

**Info — Components as Tools**

`/angular/deepagents/generative-ui/tool-based` · route `/generative-ui/tool-based`

Now tracked for the first time.

**Info — Tool Call Rendering**

`/angular/deepagents/generative-ui/tool-rendering` · route `/generative-ui/tool-rendering`

Now tracked for the first time.

**Info — Headless Threads**

`/angular/deepagents/headless-threads` · route `/headless-threads`

Now tracked for the first time.

**Info — HITL Overview**

`/angular/deepagents/human-in-the-loop` · route `/human-in-the-loop`

Now tracked for the first time.

**Info — Headless Interrupts**

`/angular/deepagents/human-in-the-loop/headless` · route `/human-in-the-loop/headless`

Now tracked for the first time.

**Info — Pausing the Agent for Input**

`/angular/deepagents/human-in-the-loop/useInterrupt` · route `/human-in-the-loop/useInterrupt`

Now tracked for the first time.

**Info — Sub-agents**

`/angular/deepagents/multi-agent/subagents` · route `/multi-agent/subagents`

Now tracked for the first time.

**Info — Prebuilt Components**

`/angular/deepagents/prebuilt-components` · route `/prebuilt-components`

Now tracked for the first time.

**Info — Threads Drawer**

`/angular/deepagents/prebuilt-components/copilot-threads-drawer` · route `/prebuilt-components/copilot-threads-drawer`

Now tracked for the first time.

**Info — Shared State**

`/angular/deepagents/shared-state` · route `/shared-state`

Now tracked for the first time.

**Info — Agent Read-Only Context**

`/angular/deepagents/shared-state/agent-readonly` · route `/shared-state/agent-readonly`

Now tracked for the first time.

**Info — MCP Servers**

`/angular/mcp-servers` · route `/mcp-servers`

Now tracked for the first time.

**Info — Model Selection**

`/angular/model-selection` · route `/model-selection`

Now tracked for the first time.

**Info — Server Tools**

`/angular/server-tools` · route `/server-tools`

Now tracked for the first time.

---

## 2026-08-18

### 06:48 UTC — 1 page, highest severity high

**High — Chat UI and customization** · _local snapshot edit, not an upstream change_

`/angular/deepagents/guides/chat-ui` · route `/chat-ui` · under “Choose a chat surface”

3 code lines, 2 prose lines changed.

````diff
+ | `CopilotChatView` | You own the agent wiring and only need the chat layout. |
+ 
+ <section class="chat-shell" aria-label="Support assistant">
+ <copilot-chat agentId="support" />
+ </section>
````

## 2026-12-08 (https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode)

## 2026-12-09 (https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs, https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui, https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog, https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions, https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces, https://docs.copilotkit.ai/deepagents/generative-ui/components/transports)

- https://docs.copilotkit.ai/deepagents/generative-ui/components/transports: LOW prose (+2 / -2)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces: LOW prose (+2 / -2)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog: LOW prose (+11 / -11)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions: LOW prose (+1 / -1)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui: LOW prose (+9 / -9)
- https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs: LOW prose (+4 / -4)

- https://docs.copilotkit.ai/deepagents/generative-ui/components/markdown-mode: HIGH code, banner (+3 / -3)

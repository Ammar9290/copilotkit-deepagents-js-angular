# Deep Agents (JavaScript) + angular harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Deep Agents (JavaScript) (angular): https://docs.copilotkit.ai/angular/deepagents. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **4380**: frontend (ng serve)
  - **4381**: ng serve for frontend-genui/ (Components and surfaces page only (React-sidebar page, Angular tab, own app); provideGenerativeUI is root-only)
  - **8600**: Copilot Runtime (frontend/server.ts): /api/copilotkit (Deep Agents graph via LangGraphAgent) and /api/copilotkit-builtin (Advanced Configuration page)
  - **8602**: LangGraph dev server (backend/agent.ts, createDeepAgent graph sample_agent)
  - **8603**: Components and surfaces: the doc's own server.ts (frontend-genui/server.ts; doc: 8200), BuiltInAgent + TanStack AI
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Angular has no server route, so the Copilot Runtime is its own Node process (`frontend/server.ts`, 8600); it binds the Deep Agents graph on the LangGraph dev server (8602) with `LangGraphAgent`.
- Doc ports 8200/2024 are overridden with `PORT` / `DEEPAGENTS_DEPLOYMENT_URL` and `langgraph dev --port`; the app's hardcoded `runtimeUrl` is `CHANGED:` to 8600.
- Each doc page is a route in `frontend/` with a chrome-free `/<route>/demo`.
- Advanced Configuration (BuiltInAgent page in the sidebar) runs on a second runtime path, ported from claude-sdk-typescript/angular.
- Env files: `backend/.env` (`OPENAI_API_KEY`) and `frontend/.env` (`OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`). Model: `openai:gpt-6-luna`.
- Page statuses are taken from the team QA doc, not probed.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.

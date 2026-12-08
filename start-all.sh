#!/usr/bin/env bash
# HARNESS: starts every Deep Agents (JavaScript) + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8602 LangGraph dev server serving the Deep Agents graph (backend/agent.ts; doc: 2024, via --port)
#   8600 Copilot Runtime (frontend/server.ts; doc: 8200, via its own PORT + DEEPAGENTS_DEPLOYMENT_URL):
#        /api/copilotkit (Deep Agents graph) and /api/copilotkit-builtin (Advanced Configuration page)
#   4380 ng serve (doc: 4200, --port)
#   8603 Components and surfaces: the doc's own server.ts (frontend-genui/server.ts; doc: 8200, CHANGED in the file)
#   4381 Components and surfaces: ng serve for frontend-genui/ (its own app: provideGenerativeUI is root-only)
# Keys: backend/.env (OPENAI_API_KEY, read by langgraph.json "env") and frontend/.env (OPENAI_API_KEY,
# CPK_INTELLIGENCE_API_KEY). A missing .env starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs
[ -f frontend/.env ] || : > frontend/.env   # `node --env-file` needs the file to exist (may be empty)

(cd backend && npx -y @langchain/langgraph-cli dev --no-browser --host 127.0.0.1 --port 8602 > ../logs/langgraph-8602.log 2>&1) &
(cd frontend && PORT=8600 DEEPAGENTS_DEPLOYMENT_URL=http://127.0.0.1:8602 COPILOTKIT_TELEMETRY_DISABLED=true node --env-file=.env --import tsx server.ts > ../logs/runtime-8600.log 2>&1) &
(cd frontend && npm start -- --port 4380 > ../logs/angular-4380.log 2>&1) &
# ADDED (2026-12-08): Components and surfaces page (React docs page, Angular tab), its own runtime and app.
(cd frontend-genui && npx tsx $( [ -f ../frontend/.env ] && echo --env-file=../frontend/.env ) server.ts > ../logs/genui-runtime-8603.log 2>&1) &
(cd frontend-genui && npm start > ../logs/angular-genui-4381.log 2>&1) &
wait

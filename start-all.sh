#!/usr/bin/env bash
# HARNESS: starts every Deep Agents (JavaScript) + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8602 LangGraph dev server serving the Deep Agents graph (backend/agent.ts; doc: 2024, via --port)
#   8600 Copilot Runtime (frontend/server.ts; doc: 8200, via its own PORT + DEEPAGENTS_DEPLOYMENT_URL):
#        /api/copilotkit (Deep Agents graph) and /api/copilotkit-builtin (Advanced Configuration page)
#   4380 ng serve (doc: 4200, --port)
# Keys: backend/.env (OPENAI_API_KEY, read by langgraph.json "env") and frontend/.env (OPENAI_API_KEY,
# CPK_INTELLIGENCE_API_KEY). A missing .env starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs
[ -f frontend/.env ] || : > frontend/.env   # `node --env-file` needs the file to exist (may be empty)

(cd backend && npx -y @langchain/langgraph-cli dev --no-browser --host 127.0.0.1 --port 8602 > ../logs/langgraph-8602.log 2>&1) &
(cd frontend && PORT=8600 DEEPAGENTS_DEPLOYMENT_URL=http://127.0.0.1:8602 COPILOTKIT_TELEMETRY_DISABLED=true node --env-file=.env --import tsx server.ts > ../logs/runtime-8600.log 2>&1) &
(cd frontend && npm start -- --port 4380 > ../logs/angular-4380.log 2>&1) &
wait

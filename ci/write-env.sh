#!/usr/bin/env bash
# CI only: writes backend/.env and frontend/.env from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# The Deep Agents graph (backend, LangGraph dev server) and the Advanced Configuration BuiltInAgent
# snippets (frontend/server.ts) run on gpt-6-luna (OPENAI_API_KEY).
set -eu
: > backend/.env
: > frontend/.env
if [ -n "${OPENAI_API_KEY:-}" ]; then
  printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> backend/.env
  printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env
else
  echo "::warning::secret OPENAI_API_KEY is not set; the servers start, but every agent call fails"
fi
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env
else
  echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set"
fi

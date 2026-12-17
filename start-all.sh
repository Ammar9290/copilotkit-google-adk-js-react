#!/usr/bin/env bash
# HARNESS: starts every Google ADK (JavaScript) + React server on its harness ports (QA-RULES §4: never 3000/8000).
#   3400 Next.js dev (doc: 3000); every Copilot Runtime route lives inside it (/api/copilotkit*), and the
#        ADK JS agent (@google/adk + @ag-ui/adk-js ADKJSAgent) runs inside the runtime: no agent process.
# Keys: frontend/.env.local (GOOGLE_API_KEY, CPK_INTELLIGENCE_API_KEY, OPENAI_API_KEY); see frontend/.env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd frontend && NODE_OPTIONS=--max-old-space-size=4096 npx next dev --port 3400 > ../logs/next-3400.log 2>&1) &
wait

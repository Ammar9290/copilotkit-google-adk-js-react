#!/usr/bin/env bash
# CI only: writes frontend/.env.local from the job's secrets (never logged). Called by the generated
# .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# Model: gemini-3.8-flash as the docs write it (GOOGLE_API_KEY). Intelligence key for the Threads pages
# (and the Quickstart runtime's CopilotKitIntelligence). OpenAI only where a page itself uses it (Voice).
set -eu
: > frontend/.env.local
if [ -n "${GOOGLE_API_KEY:-}" ]; then
  printf 'GOOGLE_API_KEY=%s\n' "$GOOGLE_API_KEY" >> frontend/.env.local
else
  echo "::warning::secret GOOGLE_API_KEY is not set; the servers start, but every ADK agent call fails"
fi
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local
else
  echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the Threads pages fail"
fi
if [ -n "${OPENAI_API_KEY:-}" ]; then
  printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
else
  echo "::warning::secret OPENAI_API_KEY is not set; pages that use OpenAI themselves (Voice) fail"
fi

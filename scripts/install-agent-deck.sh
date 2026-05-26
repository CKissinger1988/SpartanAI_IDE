#!/usr/bin/env bash
set -euo pipefail

printf '\033[36m[SentinelAI]\033[0m Installing Agent Deck from upstream...\n'
curl -fsSL https://raw.githubusercontent.com/asheshgoplani/agent-deck/main/install.sh | bash -s -- --non-interactive
printf '\033[32m[SentinelAI]\033[0m Agent Deck install script finished. Run: ./bin/sentinel-agent-deck doctor\n'

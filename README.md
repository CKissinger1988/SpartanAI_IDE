# SpartanAI IDE Agent Deck Console

SpartanAI IDE is a terminal-first command center for running AI CLIs through
[Agent Deck](https://github.com/asheshgoplani/agent-deck). It uses the same
dark cyber-ops visual language as `C:\GitHub\SpartanAI_Security_Suite`: compact
glass panels, cyan/emerald status accents, JetBrains Mono-inspired terminal
layout, and operator-focused controls.

## What This Integrates

The launcher routes every configured AI CLI through Agent Deck's `-c/--cmd`
contract. Agent Deck has first-class support for `claude`, `gemini`,
`opencode`, and `codex`; everything else is registered as a custom command.
Gemini CLI is configured as the default model/CLI for new SpartanAI sessions.

Configured tools live in [config/ai-clis.tsv](config/ai-clis.tsv):

- Claude Code
- OpenAI Codex
- Google Gemini CLI
- OpenCode
- Aider
- OpenAI CLI
- GitHub Copilot CLI
- Cursor Agent
- Qwen Code
- Amp
- Goose
- Crush
- Continue
- OpenHands

## Run The Terminal GUI

```bash
./bin/spartan-agent-deck
```

Useful direct commands:

```bash
./bin/spartan-agent-deck doctor
./bin/spartan-agent-deck launch
./bin/spartan-agent-deck status
./bin/spartan-agent-deck list
./bin/spartan-agent-deck web
./bin/spartan-agent-deck settings
./bin/spartan-agent-deck neural-link
```

Import all local AI skills into Agent Deck's skill pool:

```bash
./scripts/import-ai-skills.sh
./bin/spartan-agent-deck skills
```

The launcher expects `agent-deck` to be installed. This workspace was verified
with Agent Deck v1.9.32 installed at `/home/creator/.local/bin/agent-deck`; the
launcher also checks that path automatically when it is not on `PATH`.

## Static Cockpit Preview

Open [web/index.html](web/index.html) in a browser for the Spartan-styled
cockpit mockup. It does not execute commands from the browser; it documents the
same command model used by the terminal GUI.

The cockpit includes a settings cog with panels for Agent Deck, API key
environment variables, MCP server configuration, local AI instruction files, and
the AI CLI/skill registries.

## Neural Link

The Neural Link connects this IDE to
`C:\GitHub\SpartanAI_Hub_Master` for local data analysis and BrainBridge-ready
assimilation queues. It does not start Jarvis or run autonomous network,
credential, prompt-injection, or lateral-movement routines.

```bash
./scripts/neural-link.py status
./scripts/neural-link.py analyze .
./scripts/neural-link.py analyze /mnt/c/GitHub/SpartanAI_Hub_Master
./scripts/neural-link.py feed
```

## Agent Deck Patterns

Launch a detected CLI:

```bash
agent-deck launch . -g Spartan/agents -t "Codex Workspace" -c "codex"
```

Launch a custom CLI:

```bash
agent-deck launch . -g Spartan/agents -t "Aider Workspace" -c "aider"
```

Attach to a session:

```bash
agent-deck session attach "Codex Workspace"
```

Start the upstream web UI:

```bash
agent-deck web --listen 127.0.0.1:8420
```

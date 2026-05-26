const registry = [
  ["Claude Code", "claude", "sentinel/core", "cyan"],
  ["OpenAI Codex", "codex", "sentinel/core", "emerald"],
  ["Google Gemini", "gemini", "sentinel/core", "amber"],
  ["OpenCode", "opencode", "sentinel/core", "violet"],
  ["Aider", "aider", "sentinel/pairing", "green"],
  ["OpenAI CLI", "openai", "sentinel/api", "cyan"],
  ["GitHub Copilot", "copilot", "sentinel/pairing", "blue"],
  ["Cursor Agent", "cursor-agent", "sentinel/editors", "cyan"],
  ["Qwen Code", "qwen", "sentinel/models", "red"],
  ["Amp", "amp", "sentinel/pairing", "pink"],
  ["Goose", "goose", "sentinel/ops", "orange"],
  ["Crush", "crush", "sentinel/ops", "red"],
  ["Continue", "continue", "sentinel/editors", "blue"],
  ["OpenHands", "openhands", "sentinel/ops", "emerald"],
];

const detected = new Set(["codex", "gemini", "opencode"]);
const rows = document.querySelector("#registryRows");

rows.innerHTML = registry
  .map(([label, command, group, accent]) => {
    const state = detected.has(command) ? "detected" : "configured";
    return `
      <div class="registry-row ${accent}">
        <div>
          <strong>${label}</strong>
          <span>${group}</span>
        </div>
        <code>${command}</code>
        <em>${state}</em>
      </div>
    `;
  })
  .join("");

const apiKeys = [
  "OPENAI_API_KEY",
  "ANTHROPIC_API_KEY",
  "GEMINI_API_KEY",
  "GOOGLE_API_KEY",
  "GITHUB_TOKEN",
  "PERPLEXITY_API_KEY",
  "FIRECRAWL_API_KEY",
  "EXA_API_KEY",
];

const mcpSources = [
  ["Agent Deck catalog", "agent-deck mcp list", "managed"],
  ["Antigravity MCP", "/mnt/c/Users/ckiss/.gemini/antigravity/mcp_config.json", "local"],
  ["Codex config", "/mnt/c/Users/ckiss/.codex/config.toml", "local"],
];

const localFiles = [
  ["Codex Config", "/mnt/c/Users/ckiss/.codex/config.toml", "settings"],
  ["Codex Agents", "/mnt/c/Users/ckiss/.codex/AGENTS.md", "instructions"],
  ["Gemini Global", "/mnt/c/Users/ckiss/.gemini/GEMINI.md", "instructions"],
  ["Antigravity CLI", "/mnt/c/Users/ckiss/.gemini/antigravity-cli/settings.json", "settings"],
  ["Antigravity MCP", "/mnt/c/Users/ckiss/.gemini/antigravity/mcp_config.json", "mcp"],
  ["Sentinel Agents", "/mnt/c/GitHub/SentinelAI_Security_Suite/AGENTS.md.tmp", "instructions"],
  ["Sentinel Claude", "/mnt/c/GitHub/SentinelAI_Security_Suite/CLAUDE.md.tmp", "instructions"],
  ["Sentinel Gemini", "/mnt/c/GitHub/SentinelAI_Security_Suite/GEMINI.md.tmp", "instructions"],
  ["Creator Mandates", "/mnt/c/GitHub/SentinelAI_Security_Suite/jarvis_mandates.txt", "mandates"],
];

const skills = [
  ["ai-native-cli", "antigravity", "Agent-friendly CLI design"],
  ["codex-review", "antigravity", "Code review and changelog workflow"],
  ["agent-orchestrator", "antigravity", "Multi-agent coordination"],
  ["agent-tool-builder", "antigravity", "Build agent tools"],
  ["agents-md", "antigravity", "Agent instruction files"],
  ["imagegen", "codex", "Raster image generation skill"],
  ["openai-docs", "codex", "Official OpenAI documentation skill"],
  ["plugin-creator", "codex", "Codex plugin scaffolding"],
  ["skill-creator", "codex", "Codex skill authoring"],
  ["skill-installer", "codex", "Codex skill installation"],
];

function settingsRow(primary, secondary, state = "configured") {
  return `
    <div class="settings-row">
      <div>
        <strong>${primary}</strong>
        <span>${secondary}</span>
      </div>
      <em>${state}</em>
    </div>
  `;
}

document.querySelector("#apiKeyRows").innerHTML = apiKeys
  .map((key) => settingsRow(key, "environment variable", "external"))
  .join("");

document.querySelector("#mcpRows").innerHTML = mcpSources
  .map(([label, source, state]) => settingsRow(label, source, state))
  .join("");

document.querySelector("#localFileRows").innerHTML = localFiles
  .map(([label, path, state]) => settingsRow(label, path, state))
  .join("");

document.querySelector("#skillRows").innerHTML = skills
  .map(([label, source, desc]) => settingsRow(label, `${source} // ${desc}`, "imported"))
  .join("");

document.querySelector("#cliSettingsRows").innerHTML = registry
  .map(([label, command, group]) => settingsRow(label, `${command} // ${group}`, detected.has(command) ? "detected" : "configured"))
  .join("");

const drawer = document.querySelector("#settingsDrawer");
const cog = document.querySelector("#settingsCog");
const closeButtons = document.querySelectorAll("[data-close-settings]");
const tabButtons = document.querySelectorAll("[data-settings-tab]");
const sections = document.querySelectorAll("[data-settings-section]");

function setDrawer(open) {
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", open ? "false" : "true");
}

cog.addEventListener("click", () => setDrawer(true));
closeButtons.forEach((button) => button.addEventListener("click", () => setDrawer(false)));

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.settingsTab;
    tabButtons.forEach((item) => item.classList.toggle("active", item === button));
    sections.forEach((section) => section.classList.toggle("active", section.dataset.settingsSection === target));
  });
});

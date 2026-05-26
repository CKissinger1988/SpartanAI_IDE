const API_BASE = 'http://localhost:8421/api';

async function fetchData(endpoint) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`);
    return await response.json();
  } catch (err) {
    console.error(`Error fetching ${endpoint}:`, err);
    return null;
  }
}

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

async function init() {
  const clis = await fetchData('/config/clis');
  const skillsData = await fetchData('/config/skills');
  const usageData = await fetchData('/usage');
  const status = await fetchData('/status');

  const registryRows = document.querySelector("#registryRows");
  const cliSettingsRows = document.querySelector("#cliSettingsRows");
  const skillRows = document.querySelector("#skillRows");
  const usageRows = document.querySelector("#usageRows");

  if (clis) {
    registryRows.innerHTML = clis
      .map(([id, label, command, group, accent]) => {
        const state = "configured"; 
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

    cliSettingsRows.innerHTML = clis
      .map(([id, label, command, group]) => settingsRow(label, `${command} // ${group}`))
      .join("");
  }

  if (usageData) {
    usageRows.innerHTML = Object.entries(usageData.engines)
      .map(([id, engine]) => {
        const limit = engine.is_paid ? engine.paid_limit : engine.free_limit;
        const percent = limit ? Math.min(100, (engine.usage / limit) * 100) : 0;
        const reached = limit && engine.usage >= limit;
        return `
          <div class="usage-card ${reached ? 'limit-reached' : ''}">
            <h4>${id}</h4>
            <div class="usage-bar">
              <div class="usage-progress" style="width: ${limit ? percent : 10}%;"></div>
            </div>
            <div class="usage-info">
              <span>${engine.usage} tokens</span>
              <span>${limit || 'unlimited'}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  if (skillsData) {
    const totalSkills = skillsData.length;
    const summaryCount = document.querySelector(".settings-summary strong");
    if (summaryCount) summaryCount.textContent = totalSkills.toLocaleString();

    skillRows.innerHTML = skillsData
      .slice(0, 50) // Show first 50
      .map(([id, name, source]) => settingsRow(name, source, "imported"))
      .join("");
  }

  // Handle terminal/status updates
  if (status && status.output) {
    const terminalBody = document.querySelector(".terminal-body");
    const statusLine = document.createElement("p");
    statusLine.className = "cyan";
    statusLine.innerHTML = status.output.replace(/\n/g, '<br>');
    terminalBody.appendChild(statusLine);
  }
}

// Static data that doesn't change yet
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

document.querySelector("#apiKeyRows").innerHTML = apiKeys
  .map((key) => settingsRow(key, "environment variable", "external"))
  .join("");

// UI logic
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

init();

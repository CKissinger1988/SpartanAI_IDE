const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const app = express();
const port = 8421;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../web')));

const ROOT_DIR = path.join(__dirname, '..');

function parseTSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  return lines
    .filter(line => line && !line.startsWith('#'))
    .map(line => line.split('\t'));
}

app.get('/api/config/clis', (req, res) => {
  try {
    const clis = parseTSV(path.join(ROOT_DIR, 'config/ai-clis.tsv'));
    res.json(clis);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/config/skills', (req, res) => {
  try {
    const skills = parseTSV(path.join(ROOT_DIR, 'config/ai-skills.tsv'));
    res.json(skills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/usage', (req, res) => {
  try {
    const usage = fs.readFileSync(path.join(ROOT_DIR, 'config/usage-tracker.json'), 'utf-8');
    res.json(JSON.parse(usage));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/status', (req, res) => {
  exec('bash ./bin/spartan-agent-deck doctor', { cwd: ROOT_DIR }, (err, stdout, stderr) => {
    res.json({
      output: stdout,
      error: stderr || (err ? err.message : null)
    });
  });
});

app.get('/api/analyze', (req, res) => {
  const target = req.query.path || ROOT_DIR;
  // Basic analysis: count files by extension
  const stats = {};
  function walk(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        if (!['.git', 'node_modules', '.venv'].includes(file)) {
          walk(fullPath);
        }
      } else {
        const ext = path.extname(file);
        stats[ext] = (stats[ext] || 0) + 1;
      }
    }
  }

  try {
    walk(target);
    res.json({ path: target, stats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`SpartanAI Cockpit Server running at http://localhost:${port}`);
});

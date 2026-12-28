/**
 * Runs the tvultimate.org build + 10,000-check QA gate and posts any frontend
 * failures (or always, when --always is passed) to Discord via DISCORD_WEBHOOK_URL.
 *
 * Usage:
 *   node scripts/notify-discord.mjs            # build + test; alert Discord on failure
 *   node scripts/notify-discord.mjs --always   # build + test; post pass OR fail to Discord
 *   node scripts/notify-discord.mjs --skip-build --always
 */

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';

function loadDotEnv() {
  const envPath = resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key && !process.env[key]) process.env[key] = val;
  }
}

loadDotEnv();

const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
const alwaysNotify = process.argv.includes('--always');
const skipBuild = process.argv.includes('--skip-build');
const sourceLabel = process.env.GITHUB_ACTIONS ? 'GitHub Actions' : 'Local QA Gate';

function runStep(cmd, args) {
  const res = spawnSync(cmd, args, {
    encoding: 'utf8',
    env: process.env,
  });
  if (res.stdout) process.stdout.write(res.stdout);
  if (res.stderr) process.stderr.write(res.stderr);
  return {
    ok: res.status === 0,
    code: res.status ?? 1,
    output: `${res.stdout ?? ''}\n${res.stderr ?? ''}`.trim(),
  };
}

// Always clear any stale astro preview server first (AGENTS.md guardrail).
spawnSync('npx', ['astro', 'preview', 'stop'], { stdio: 'ignore', env: process.env });

let stage = 'QA Gate (npm test)';
let result = { ok: true, code: 0, output: '' };

if (!skipBuild) {
  stage = 'Production Build (npm run build)';
  result = runStep('npm', ['run', 'build']);
}

if (result.ok) {
  stage = 'QA Gate (npm test)';
  result = runStep('npm', ['test']);
}

const shouldSend = !result.ok || alwaysNotify;

if (shouldSend) {
  if (!webhookUrl) {
    console.error('DISCORD_WEBHOOK_URL is not set; skipping Discord notification.');
    process.exit(result.code);
  }

  const lines = result.output.split(/\r?\n/).filter(Boolean);
  const summaryLine =
    lines.find((l) => l.startsWith('PASS —') || l.startsWith('FAIL —')) ??
    (result.ok ? 'Build & QA gate passed.' : `${stage} failed with exit code ${result.code}.`);

  let details = '';
  if (!result.ok) {
    const failStart = lines.findIndex((l) => l.startsWith('FAIL —'));
    const excerpt = (failStart >= 0 ? lines.slice(failStart + 1) : lines.slice(-25)).join('\n');
    details = excerpt.length > 3400 ? `${excerpt.slice(0, 3400)}\n…(truncated)` : excerpt;
  }

  const payload = {
    username: 'TVUltimate FE Monitor',
    embeds: [
      {
        title: result.ok
          ? 'tvultimate.org — Frontend QA Gate Passed'
          : `tvultimate.org — Frontend Issue Detected (${stage})`,
        description: details ? `**${summaryLine}**\n\`\`\`\n${details}\n\`\`\`` : `**${summaryLine}**`,
        color: result.ok ? 0x2ecc71 : 0xe74c3c,
        fields: [
          { name: 'Source', value: sourceLabel, inline: true },
          { name: 'Site', value: 'https://tvultimate.org/', inline: true },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };

  const resp = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!resp.ok) {
    console.error(`Discord webhook failed: HTTP ${resp.status}`);
  } else {
    console.log(`Discord alert sent (${result.ok ? 'PASS' : 'FAIL'}).`);
  }
}

process.exit(result.code);

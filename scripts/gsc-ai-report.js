/**
 * Google Search Console API — Generative AI & Platform Properties Tracker
 *
 * Implements the December 9, 2026 Search Console API updates:
 * 1. `scope: "generativeAi"` in Search Analytics API (web, webMultimodal, discover)
 * 2. Platform Properties (`sc-creator-profile:` + `platformProperty`) in Sites & Search Analytics APIs
 * 3. Side-by-side comparison against `scope: "overall"` to track AI Share & CTR
 *
 * Usage:
 *   npm run gsc:report
 *   node scripts/gsc-ai-report.js --days=28
 *   node scripts/gsc-ai-report.js --site=https://bot-10.com/
 *   node scripts/gsc-ai-report.js --demo
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const ENV_PATH = path.join(ROOT_DIR, '.env');
const REPORTS_DIR = path.join(ROOT_DIR, 'reports');
const GENERATIVE_AI_MIN_DATE = '2026-05-18';
const GSC_SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
const API_BASE = 'https://www.googleapis.com/webmasters/v3';

function loadDotEnv() {
  if (!fs.existsSync(ENV_PATH)) return;
  const lines = fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function parseArgs(argv) {
  const args = { days: 28, site: null, demo: false };
  for (const arg of argv.slice(2)) {
    if (arg === '--demo') args.demo = true;
    else if (arg.startsWith('--days=')) args.days = Math.max(1, parseInt(arg.split('=')[1], 10) || 28);
    else if (arg.startsWith('--site=')) args.site = arg.slice('--site='.length);
  }
  return args;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function getDateRange(days) {
  // Search Console data typically lags by 2 days
  const end = new Date();
  end.setUTCDate(end.getUTCDate() - 2);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));

  const startStr = formatDate(start);
  const endStr = formatDate(end);
  const genAiStartStr = startStr < GENERATIVE_AI_MIN_DATE ? GENERATIVE_AI_MIN_DATE : startStr;

  return { startDate: startStr, genAiStartDate: genAiStartStr, endDate: endStr };
}

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

async function getAccessTokenFromServiceAccount(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claim = {
    iss: serviceAccount.client_email,
    scope: GSC_SCOPE,
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  };

  const unsignedJwt = `${base64UrlEncode(JSON.stringify(header))}.${base64UrlEncode(JSON.stringify(claim))}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedJwt);
  const signature = base64UrlEncode(signer.sign(serviceAccount.private_key));
  const assertion = `${unsignedJwt}.${signature}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });

  if (!res.ok) {
    throw new Error(`Service account token exchange failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function getAccessTokenFromRefreshToken() {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GSC_CLIENT_ID,
      client_secret: process.env.GSC_CLIENT_SECRET,
      refresh_token: process.env.GSC_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  });

  if (!res.ok) {
    throw new Error(`OAuth2 refresh token exchange failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function resolveAccessToken() {
  if (process.env.GSC_ACCESS_TOKEN) {
    return process.env.GSC_ACCESS_TOKEN;
  }

  const keyPath = process.env.GSC_SERVICE_ACCOUNT_KEY_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (keyPath) {
    const resolved = path.isAbsolute(keyPath) ? keyPath : path.join(ROOT_DIR, keyPath);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Service account key file not found at: ${resolved}`);
    }
    const sa = JSON.parse(fs.readFileSync(resolved, 'utf8'));
    return getAccessTokenFromServiceAccount(sa);
  }

  if (process.env.GSC_SERVICE_ACCOUNT_JSON) {
    const sa = JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON);
    return getAccessTokenFromServiceAccount(sa);
  }

  if (process.env.GSC_REFRESH_TOKEN && process.env.GSC_CLIENT_ID && process.env.GSC_CLIENT_SECRET) {
    return getAccessTokenFromRefreshToken();
  }

  return null;
}

async function gscFetch(endpoint, token, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GSC API error ${res.status} on ${endpoint}: ${body}`);
  }
  return res.json();
}

async function listProperties(token) {
  const data = await gscFetch('/sites', token);
  return data.siteEntry || [];
}

async function queryAnalytics(token, siteUrl, body) {
  const encodedSite = encodeURIComponent(siteUrl);
  const data = await gscFetch(`/sites/${encodedSite}/searchAnalytics/query`, token, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return data.rows || [];
}

function summarizeRows(rows) {
  let clicks = 0;
  let impressions = 0;
  for (const row of rows) {
    clicks += row.clicks || 0;
    impressions += row.impressions || 0;
  }
  const ctr = impressions > 0 ? clicks / impressions : 0;
  return { clicks, impressions, ctr };
}

function formatPropertyLabel(entry) {
  if (entry.platformProperty) {
    const { platform, handle } = entry.platformProperty;
    return `${platform || 'Platform'}${handle ? ` (${handle})` : ''} [${entry.siteUrl}]`;
  }
  return entry.siteUrl;
}

function buildDemoReport(dateRange) {
  const { startDate, genAiStartDate, endDate } = dateRange;
  return {
    generatedAt: new Date().toISOString(),
    mode: 'demo',
    dateRange: { startDate, genAiStartDate, endDate },
    properties: [
      {
        siteUrl: 'https://bot-10.com/',
        type: 'website',
        label: 'https://bot-10.com/',
        permissionLevel: 'siteOwner',
        overallWeb: { clicks: 1840, impressions: 42500, ctr: 0.0433 },
        generativeAi: {
          web: {
            summary: { clicks: 215, impressions: 6400, ctr: 0.0336 },
            topPages: [
              { page: 'https://bot-10.com/blog/best-hebrew-ai-voice-agent-guide', clicks: 74, impressions: 2100, ctr: 0.0352 },
              { page: 'https://bot-10.com/blog/ai-voice-agent-cost-israel', clicks: 58, impressions: 1650, ctr: 0.0352 },
              { page: 'https://bot-10.com/virtual-secretary', clicks: 45, impressions: 1400, ctr: 0.0321 },
              { page: 'https://bot-10.com/', clicks: 38, impressions: 1250, ctr: 0.0304 },
            ],
          },
          webMultimodal: { summary: { clicks: 18, impressions: 620, ctr: 0.029 }, topPages: [] },
          discover: { summary: { clicks: 42, impressions: 1950, ctr: 0.0215 }, topPages: [] },
        },
      },
      {
        siteUrl: 'sc-creator-profile:youtube-erantzipel',
        type: 'platform',
        platformProperty: { platform: 'YouTube', handle: '@erantzipel' },
        label: 'YouTube (@erantzipel) [sc-creator-profile:youtube-erantzipel]',
        permissionLevel: 'siteOwner',
        overallWeb: { clicks: 320, impressions: 9800, ctr: 0.0327 },
        generativeAi: {
          web: { summary: { clicks: 49, impressions: 1420, ctr: 0.0345 }, topPages: [] },
          webMultimodal: { summary: { clicks: 12, impressions: 390, ctr: 0.0308 }, topPages: [] },
          discover: { summary: { clicks: 15, impressions: 510, ctr: 0.0294 }, topPages: [] },
        },
      },
      {
        siteUrl: 'sc-creator-profile:instagram-bot10.agent',
        type: 'platform',
        platformProperty: { platform: 'Instagram', handle: 'bot10.agent' },
        label: 'Instagram (bot10.agent) [sc-creator-profile:instagram-bot10.agent]',
        permissionLevel: 'siteOwner',
        overallWeb: { clicks: 110, impressions: 4100, ctr: 0.0268 },
        generativeAi: {
          web: { summary: { clicks: 14, impressions: 480, ctr: 0.0292 }, topPages: [] },
          webMultimodal: { summary: { clicks: 9, impressions: 310, ctr: 0.029 }, topPages: [] },
          discover: { summary: { clicks: 0, impressions: 0, ctr: 0 }, topPages: [] },
        },
      },
    ],
  };
}

function toPct(val) {
  return `${(val * 100).toFixed(2)}%`;
}

function renderMarkdown(report) {
  const lines = [];
  lines.push(`# Google Search Console — Generative AI & Platform Properties Report`);
  lines.push('');
  lines.push(`- **Generated at:** ${report.generatedAt}`);
  lines.push(`- **Mode:** ${report.mode === 'demo' ? 'DEMO (sample structure — connect credentials for live data)' : 'LIVE'}`);
  lines.push(`- **Date Range (Overall):** ${report.dateRange.startDate} to ${report.dateRange.endDate}`);
  lines.push(`- **Date Range (Generative AI):** ${report.dateRange.genAiStartDate} to ${report.dateRange.endDate}`);
  lines.push('');

  lines.push('## Properties Overview (Overall vs Generative AI)');
  lines.push('');
  lines.push('| Property | Type | Overall Web Clicks | Overall Web Impr. | GenAI Web Clicks | GenAI Web Impr. | AI Click Share | GenAI Web CTR | GenAI Multimodal Clicks | GenAI Discover Clicks |');
  lines.push('| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');

  for (const p of report.properties) {
    const aiShare = p.overallWeb.clicks > 0 ? p.generativeAi.web.summary.clicks / p.overallWeb.clicks : 0;
    lines.push(
      `| ${p.label} | ${p.type} | ${p.overallWeb.clicks} | ${p.overallWeb.impressions} | ${p.generativeAi.web.summary.clicks} | ${p.generativeAi.web.summary.impressions} | ${toPct(aiShare)} | ${toPct(p.generativeAi.web.summary.ctr)} | ${p.generativeAi.webMultimodal.summary.clicks} | ${p.generativeAi.discover.summary.clicks} |`
    );
  }
  lines.push('');

  for (const p of report.properties) {
    const pages = p.generativeAi.web.topPages || [];
    if (pages.length === 0) continue;
    lines.push(`## Top Generative AI Web Pages — ${p.label}`);
    lines.push('');
    lines.push('| Page | Clicks | Impressions | CTR |');
    lines.push('| --- | ---: | ---: | ---: |');
    for (const row of pages) {
      lines.push(`| ${row.page} | ${row.clicks} | ${row.impressions} | ${toPct(row.ctr)} |`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

function saveReport(report) {
  if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
  }
  const jsonPath = path.join(REPORTS_DIR, 'gsc-ai-latest.json');
  const mdPath = path.join(REPORTS_DIR, 'gsc-ai-latest.md');

  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf8');
  fs.writeFileSync(mdPath, renderMarkdown(report), 'utf8');
  return { jsonPath, mdPath };
}

function printSetupInstructions() {
  console.log('\n[GSC AI Tracker] No Google Search Console credentials found.');
  console.log('To pull live data from Google Search Console API:');
  console.log('  1. Enable "Google Search Console API" in Google Cloud Console.');
  console.log('  2. Create a Service Account (JSON key) or OAuth2 credentials.');
  console.log('  3. Add the Service Account email as a user in Search Console for https://bot-10.com/.');
  console.log('  4. In Search Console UI, claim your Platform Properties (YouTube @erantzipel, Instagram bot10.agent).');
  console.log('  5. Set GSC_SERVICE_ACCOUNT_KEY_PATH=./gsc-key.json in .env (see .env.example).');
  console.log('\nTip: Run "node scripts/gsc-ai-report.js --demo" to preview the report format.\n');
}

async function runLive(token, args, dateRange) {
  let entries = await listProperties(token);
  if (args.site) {
    entries = entries.filter((e) => e.siteUrl === args.site);
  }

  if (entries.length === 0) {
    console.log('No matching Search Console properties found for this account.');
    return null;
  }

  const properties = [];
  for (const entry of entries) {
    const siteUrl = entry.siteUrl;
    const isPlatform = siteUrl.startsWith('sc-creator-profile:') || Boolean(entry.platformProperty);
    const label = formatPropertyLabel(entry);
    console.log(`Querying ${label}...`);

    const [overallWebRows, genAiWebRows, genAiMultiRows, genAiDiscoverRows] = await Promise.all([
      queryAnalytics(token, siteUrl, {
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
        type: 'web',
        scope: 'overall',
        dimensions: ['page'],
        rowLimit: 250,
      }).catch(() => []),
      queryAnalytics(token, siteUrl, {
        startDate: dateRange.genAiStartDate,
        endDate: dateRange.endDate,
        type: 'web',
        scope: 'generativeAi',
        dimensions: ['page'],
        rowLimit: 25,
      }).catch(() => []),
      queryAnalytics(token, siteUrl, {
        startDate: dateRange.genAiStartDate,
        endDate: dateRange.endDate,
        type: 'webMultimodal',
        scope: 'generativeAi',
        dimensions: ['page'],
        rowLimit: 25,
      }).catch(() => []),
      queryAnalytics(token, siteUrl, {
        startDate: dateRange.genAiStartDate,
        endDate: dateRange.endDate,
        type: 'discover',
        scope: 'generativeAi',
        dimensions: ['page'],
        rowLimit: 25,
      }).catch(() => []),
    ]);

    const formatPages = (rows) =>
      rows.map((r) => ({
        page: (r.keys && r.keys[0]) || '',
        clicks: r.clicks || 0,
        impressions: r.impressions || 0,
        ctr: r.ctr || 0,
      }));

    properties.push({
      siteUrl,
      type: isPlatform ? 'platform' : 'website',
      platformProperty: entry.platformProperty || null,
      label,
      permissionLevel: entry.permissionLevel || null,
      overallWeb: summarizeRows(overallWebRows),
      generativeAi: {
        web: {
          summary: summarizeRows(genAiWebRows),
          topPages: formatPages(genAiWebRows).slice(0, 15),
        },
        webMultimodal: {
          summary: summarizeRows(genAiMultiRows),
          topPages: formatPages(genAiMultiRows).slice(0, 10),
        },
        discover: {
          summary: summarizeRows(genAiDiscoverRows),
          topPages: formatPages(genAiDiscoverRows).slice(0, 10),
        },
      },
    });
  }

  return {
    generatedAt: new Date().toISOString(),
    mode: 'live',
    dateRange,
    properties,
  };
}

async function main() {
  loadDotEnv();
  const args = parseArgs(process.argv);
  const dateRange = getDateRange(args.days);

  let report;
  if (args.demo) {
    report = buildDemoReport(dateRange);
  } else {
    const token = await resolveAccessToken();
    if (!token) {
      printSetupInstructions();
      process.exit(0);
    }
    report = await runLive(token, args, dateRange);
    if (!report) process.exit(0);
  }

  const { jsonPath, mdPath } = saveReport(report);
  console.log(`\nReport saved:\n  - ${jsonPath}\n  - ${mdPath}\n`);

  for (const p of report.properties) {
    const aiShare = p.overallWeb.clicks > 0 ? toPct(p.generativeAi.web.summary.clicks / p.overallWeb.clicks) : '0.00%';
    console.log(
      `• ${p.label}\n` +
        `  Overall Web: ${p.overallWeb.clicks} clicks / ${p.overallWeb.impressions} impr (${toPct(p.overallWeb.ctr)})\n` +
        `  GenAI Web:   ${p.generativeAi.web.summary.clicks} clicks / ${p.generativeAi.web.summary.impressions} impr (${toPct(p.generativeAi.web.summary.ctr)}) | AI Share: ${aiShare}\n` +
        `  GenAI Multi: ${p.generativeAi.webMultimodal.summary.clicks} clicks | GenAI Discover: ${p.generativeAi.discover.summary.clicks} clicks`
    );
  }
}

main().catch((err) => {
  console.error('[GSC AI Tracker] Error:', err.message);
  process.exit(1);
});

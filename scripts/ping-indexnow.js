const fs = require('fs');
const path = require('path');

const HOST = 'bot-10.com';
const KEY = 'ae674da517bd6ebed3b1475140d3219d';
const SITEMAP_PATH = path.join(__dirname, '..', 'public', 'sitemap.xml');

async function main() {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());

  if (urlList.length === 0) {
    throw new Error('No <loc> URLs found in public/sitemap.xml');
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow for ${HOST}...`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(text);

  if (!res.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('IndexNow submission failed:', err.message);
  process.exit(1);
});

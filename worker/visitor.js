// In-memory caches (per Cloudflare Worker isolate)
const GEO_IP_CACHE = new Map();
const MAX_GEO_CACHE = 500;

const TELEGRAM_ALERT_COOLDOWN_MS = 20 * 60 * 1000;
const RECENT_TELEGRAM_ALERTS = new Map();
const MAX_ALERT_CACHE = 1000;

function setCappedMap(map, key, value, maxSize) {
  if (map.has(key)) {
    map.delete(key);
  }
  map.set(key, value);
  while (map.size > maxSize) {
    const oldestKey = map.keys().next().value;
    if (oldestKey === undefined) break;
    map.delete(oldestKey);
  }
}

export function getCountryFlag(countryCode) {
  if (!countryCode || countryCode.length !== 2) return '🌐';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function truncateStr(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function parseChatIds(raw) {
  if (!raw) return [];
  return String(raw)
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function getClientIp(request) {
  const headers = request.headers;
  const cfIp = headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.split(',')[0].trim();

  const xForwarded = headers.get('x-forwarded-for');
  if (xForwarded) return xForwarded.split(',')[0].trim();

  const xRealIp = headers.get('x-real-ip');
  if (xRealIp) return xRealIp.split(',')[0].trim();

  return '127.0.0.1';
}

export async function getClientGeo(ip, request) {
  const cf = request?.cf || {};
  const headers = request?.headers;

  const headerCountry = headers ? headers.get('cf-ipcountry') : '';
  const headerCity = headers ? headers.get('cf-ipcity') : '';
  const headerRegion = headers ? headers.get('cf-region') || headers.get('cf-region-code') : '';

  let edgeCity = '';
  let edgeRegion = '';
  const rawCity = cf.city || headerCity || '';
  const rawRegion = cf.region || headerRegion || '';

  try {
    edgeCity = rawCity ? decodeURIComponent(String(rawCity)) : '';
  } catch {
    edgeCity = String(rawCity);
  }
  try {
    edgeRegion = rawRegion ? decodeURIComponent(String(rawRegion)) : '';
  } catch {
    edgeRegion = String(rawRegion);
  }

  const edgeCountryCode = String(cf.country || headerCountry || '').toUpperCase();
  const cfOrg = typeof cf.asOrganization === 'string' ? cf.asOrganization.trim() : '';

  // 1. Private or localhost IPs
  if (
    !ip ||
    ip === '127.0.0.1' ||
    ip === 'localhost' ||
    ip === '::1' ||
    ip.startsWith('10.') ||
    ip.startsWith('192.168.') ||
    ip.startsWith('100.64.')
  ) {
    return {
      location: 'Localhost / Dev Network',
      city: 'Localhost',
      region: 'Dev',
      country: 'Local',
      countryCode: 'DEV',
      org: 'Local Network',
      hosting: false,
      flag: '💻',
    };
  }

  // 2. Cache lookup (includes org & hosting flags)
  if (GEO_IP_CACHE.has(ip)) {
    const cached = GEO_IP_CACHE.get(ip);
    if (edgeCountryCode || edgeCity) {
      const parts = [
        edgeCity || cached.city,
        edgeRegion || cached.region,
        edgeCountryCode || cached.countryCode,
      ].filter(Boolean);
      return {
        ...cached,
        city: edgeCity || cached.city,
        region: edgeRegion || cached.region,
        countryCode: edgeCountryCode || cached.countryCode,
        country: cached.country || edgeCountryCode,
        location: parts.join(', ') || cached.location,
        flag: getCountryFlag(edgeCountryCode || cached.countryCode),
      };
    }
    return cached;
  }

  // 3. Fast GeoIP lookup (ip-api.com) with 1.2s timeout to detect cloud/hosting ASNs
  let ipApiData = null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1200);
    try {
      const res = await fetch(
        `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,countryCode,regionName,city,org,isp,hosting`,
        { signal: controller.signal }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.status === 'success') {
          ipApiData = {
            city: data.city || '',
            region: data.regionName || '',
            country: data.country || '',
            countryCode: String(data.countryCode || '').toUpperCase(),
            org: data.org || data.isp || '',
            hosting: Boolean(data.hosting),
          };
        }
      }
    } finally {
      clearTimeout(timer);
    }
  } catch {
    // Fail silently to Cloudflare edge metadata
  }

  const finalCity = edgeCity || ipApiData?.city || '';
  const finalRegion = edgeRegion || ipApiData?.region || '';
  const finalCountryCode = edgeCountryCode || ipApiData?.countryCode || '';
  const finalCountry = ipApiData?.country || finalCountryCode;
  const parts = [finalCity, finalRegion, finalCountryCode || finalCountry].filter(Boolean);

  const geoInfo = {
    location: parts.join(', ') || 'Unknown Location',
    city: finalCity,
    region: finalRegion,
    country: finalCountry,
    countryCode: finalCountryCode,
    org: ipApiData?.org || cfOrg || (edgeCountryCode ? 'Cloudflare Edge' : ''),
    hosting: ipApiData?.hosting ?? false,
    flag: getCountryFlag(finalCountryCode),
  };

  setCappedMap(GEO_IP_CACHE, ip, geoInfo, MAX_GEO_CACHE);
  return geoInfo;
}

const BOT_PATTERNS = [
  'bot',
  'crawl',
  'spider',
  'headless',
  'lighthouse',
  'slurp',
  'facebookexternalhit',
  'facebookcatalog',
  'meta-externalagent',
  'redditbot',
  'bytespider',
  'gptbot',
  'claude',
  'perplexity',
  'google-extended',
  'yandex',
  'duckduckbot',
  'dataprovider',
  'ahrefs',
  'semrush',
  'mj12',
  'dotbot',
  'petalbot',
  'twitterbot',
  'linkedinbot',
  'slackbot',
  'whatsapp',
  'telegrambot',
  'discordbot',
  'curl/',
  'wget/',
  'python',
  'axios',
  'node-fetch',
  'undici',
  'go-http-client',
  'httpclient',
  'playwright',
  'puppeteer',
  'selenium',
  'phantomjs',
  'pagespeed',
  'gtmetrix',
  'uptimerobot',
  'pingdom',
  'checkly',
  'datadog',
  'statuscake',
  'zgrab',
  'nmap',
  'masscan',
  'scraper',
  'indexer',
  'archive.org',
];

const CLOUD_HOST_PATTERNS = [
  'linode',
  'digitalocean',
  'leaseweb',
  'hostroyale',
  'ace data',
  'h4y technologies',
  'ippn',
  'tier.net',
  'ovh',
  'hetzner',
  'google cloud',
  'google llc',
  'alibaba',
  'tencent',
  'huawei',
  'oracle',
  'vultr',
  'contabo',
  'choopa',
  'colo',
  'datacamp',
  'server',
];

export function classifyVisitor(userAgentStr = '', orgStr = '', isHosting = false) {
  const ua = String(userAgentStr || '').toLowerCase();
  const org = String(orgStr || '').toLowerCase();

  // 1. Search engine crawlers
  if (
    ua.includes('googlebot') ||
    org.includes('googlebot') ||
    ua.includes('google-inspectiontool') ||
    ua.includes('adsbot-google')
  ) {
    return {
      tag: '🤖 GOOGLEBOT',
      device: ua.includes('nexus 5x') ? 'Googlebot (Mobile)' : 'Google Search Crawler',
      isHuman: false,
    };
  }
  if (ua.includes('bingbot') || ua.includes('bingpreview')) {
    return { tag: '🤖 BINGBOT', device: 'Bing Search Crawler', isHuman: false };
  }
  if (ua.includes('applebot') || (org.includes('apple inc') && isHosting)) {
    return { tag: '🤖 APPLEBOT', device: 'Apple Web Crawler', isHuman: false };
  }

  // 2. Known crawlers, preview bots, CLI clients, synthetic monitors, and spoofed UAs
  if (
    !ua ||
    BOT_PATTERNS.some((b) => ua.includes(b)) ||
    /linux,\s*android\s+\d+,\s*k/i.test(userAgentStr)
  ) {
    return { tag: '🤖 BOT/CRAWLER', device: 'Automated Bot / AI Crawler', isHuman: false };
  }

  // 3. Security Scanners
  if (org.includes('palo alto') || ua.includes('censys') || ua.includes('shodan')) {
    return { tag: '🛡️ SECURITY SCANNER', device: 'Security Scanner', isHuman: false };
  }

  // 4. Datacenter / Cloud / VPN
  if (['amazon', 'aws', 'ec2'].some((h) => org.includes(h))) {
    return { tag: '🤖 AWS/HEADLESS BOT', device: 'AWS Cloud Server', isHuman: false };
  }
  if (['azure', 'microsoft'].some((h) => org.includes(h))) {
    return { tag: '🤖 AZURE/HEADLESS BOT', device: 'Azure Cloud Server', isHuman: false };
  }
  if (['m247', 'express technologies', 'vpn', 'proxy'].some((v) => org.includes(v))) {
    return { tag: '🛡️ VPN/PROXY NODE', device: 'VPN / Proxy Node', isHuman: false };
  }
  if (isHosting || CLOUD_HOST_PATTERNS.some((h) => org.includes(h))) {
    const shortOrg = orgStr.length > 22 ? `${orgStr.slice(0, 22)}..` : orgStr;
    return {
      tag: '🤖 CLOUD/DATACENTER',
      device: shortOrg ? `Cloud Host (${shortOrg})` : 'Cloud Host',
      isHuman: false,
    };
  }

  // 5. Real human users
  if (ua.includes('iphone')) return { tag: '👤 HUMAN USER', device: 'Apple iPhone', isHuman: true };
  if (ua.includes('ipad')) return { tag: '👤 HUMAN USER', device: 'Apple iPad', isHuman: true };
  if (ua.includes('android')) return { tag: '👤 HUMAN USER', device: 'Android Device', isHuman: true };
  if (ua.includes('macintosh') || ua.includes('mac os x')) {
    return { tag: '👤 HUMAN USER', device: 'Apple Mac', isHuman: true };
  }
  if (ua.includes('windows')) return { tag: '👤 HUMAN USER', device: 'Windows PC', isHuman: true };
  if (ua.includes('linux')) return { tag: '👤 HUMAN USER', device: 'Linux Desktop', isHuman: true };

  return { tag: '👤 HUMAN USER', device: 'Web Browser', isHuman: true };
}

export async function sendTelegramVisitorAlert(record, env) {
  const token = String(env?.TELEGRAM_BOT_TOKEN || '').trim();
  const chatIds = parseChatIds(env?.TELEGRAM_CHAT_ID);

  if (!token || chatIds.length === 0) return;

  // Anti-spam cooldown: 1 alert per IP every 20 minutes
  const now = Date.now();
  const lastAlert = RECENT_TELEGRAM_ALERTS.get(record.ip);
  if (lastAlert && now - lastAlert < TELEGRAM_ALERT_COOLDOWN_MS) {
    return;
  }
  setCappedMap(RECENT_TELEGRAM_ALERTS, record.ip, now, MAX_ALERT_CACHE);

  const cleanLocation = record.geo.location || 'Unknown Location';
  const orgInfo = record.geo.org ? ` (${escapeHtml(record.geo.org)})` : '';
  const dateStr = new Date().toLocaleString('en-US', {
    timeZone: 'Asia/Jerusalem',
    hour12: false,
  });

  const text = [
    `🔔 <b>New Site Visitor on Bot 10!</b>`,
    ``,
    `👤 <b>Visitor:</b> ${escapeHtml(record.classification.tag)} (${escapeHtml(record.classification.device)})`,
    `📍 <b>Location:</b> ${record.geo.flag} ${escapeHtml(cleanLocation)}${orgInfo}`,
    `🌐 <b>IP:</b> <code>${escapeHtml(record.ip)}</code>`,
    `📄 <b>Page:</b> <code>${escapeHtml(record.path)}</code>`,
    `🧭 <b>Referer:</b> ${escapeHtml(record.referer || 'Direct visit')}`,
    record.screen ? `🖥️ <b>Screen:</b> ${escapeHtml(record.screen)}` : '',
    `⏰ <b>Time (IL):</b> ${escapeHtml(dateStr)}`,
  ]
    .filter(Boolean)
    .join('\n');

  await Promise.allSettled(
    chatIds.map(async (chatId) => {
      try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        });
        if (!res.ok) {
          console.error(
            JSON.stringify({
              event: 'telegram_visitor_alert_failed',
              status: res.status,
              chatId,
            })
          );
        }
      } catch (err) {
        console.error(
          JSON.stringify({
            event: 'telegram_visitor_alert_error',
            error: err instanceof Error ? err.message : String(err),
          })
        );
      }
    })
  );
}

export async function handleTrackVisit(request, env) {
  try {
    const ip = getClientIp(request);
    const userAgent = request.headers.get('user-agent') || '';
    const body = await request.json().catch(() => ({}));

    const path = truncateStr(body?.path, 300) || '/';
    const referer =
      truncateStr(body?.referer, 500) ||
      truncateStr(request.headers.get('referer'), 500) ||
      'direct';
    const screen = truncateStr(body?.screen, 32) || undefined;

    const geo = await getClientGeo(ip, request);
    const classification = classifyVisitor(userAgent, geo.org, geo.hosting);

    const record = {
      ip,
      path,
      referer,
      userAgent,
      geo,
      classification,
      screen,
    };

    console.log(
      JSON.stringify({
        event: 'site_visitor',
        tag: classification.tag,
        isHuman: classification.isHuman,
        device: classification.device,
        location: geo.location,
        org: geo.org,
        ip,
        path,
        referer,
      })
    );

    if (classification.isHuman) {
      await sendTelegramVisitorAlert(record, env);
    }

    return new Response(
      JSON.stringify({
        ok: true,
        tag: classification.tag,
        device: classification.device,
        location: geo.location,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'track_visit_error',
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return new Response(JSON.stringify({ ok: false }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }
}

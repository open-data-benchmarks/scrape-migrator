const APP_URL = "https://everyinfra.com/app?ref=d2-mig-sm5-b1&ui_locales=en";
const DOCS_URL = "https://everyinfra.com/app?ref=d2-mig-sm5-b1&ui_locales=en";

export const MAPPING_CATALOG = [
  {
    id: "apify_google_maps",
    source_provider: "apify",
    match: /compass\/crawler-google-places|apify\/google-maps|google-maps-scraper/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/google_maps_reviews/search",
    payload_example: { keyword: "specialty coffee Austin TX" },
    source_est_per_1k_usd: 4.00,
    target_per_1k_usd: 1.39,
    note: "Replaces Apify Google Maps Actor polling with a single sync JSON call (15 places/unit).",
  },
  {
    id: "apify_tiktok",
    source_provider: "apify",
    match: /clockworks\/tiktok|apify\/tiktok|free-tiktok-scraper/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/tiktok/search",
    payload_example: { keyword: "matcha recipe" },
    source_est_per_1k_usd: 5.00,
    target_per_1k_usd: 0.56,
    note: "Replaces Apify TikTok Actor compute + proxy units with $0.56/1K sync JSON.",
  },
  {
    id: "apify_amazon",
    source_provider: "apify",
    match: /junglee\/amazon|apify\/amazon|amazon-crawler/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/amazon/search",
    payload_example: { keyword: "ergonomic keyboard" },
    source_est_per_1k_usd: 4.50,
    target_per_1k_usd: 2.24,
    note: "Direct Amazon keyword/product JSON without managing actor memory or residential proxies.",
  },
  {
    id: "apify_youtube_transcript",
    source_provider: "apify",
    match: /youtube-transcript|streamers\/youtube|apify\/youtube/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/youtube/transcript",
    payload_example: { url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
    source_est_per_1k_usd: 3.00,
    target_per_1k_usd: 0.56,
    note: "Sync YouTube transcript JSON at $0.56/1K ($0/mo).",
  },
  {
    id: "serpapi_google_maps",
    source_provider: "serpapi",
    match: /serpapi\.com\/search[^\s"']*engine=google_maps|["']engine["']\s*[:=]\s*["']google_maps["']/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/google_maps_reviews/search",
    payload_example: { keyword: "dentist near Brooklyn NY" },
    source_est_per_1k_usd: 15.00,
    target_per_1k_usd: 1.39,
    note: "Replaces SerpApi $75/mo (5,000 searches = $15/1K) with $1.39/1K pay-as-you-go.",
  },
  {
    id: "serpapi_amazon",
    source_provider: "serpapi",
    match: /serpapi\.com\/search[^\s"']*engine=amazon|["']engine["']\s*[:=]\s*["']amazon["']/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/amazon/search",
    payload_example: { keyword: "usb-c dock" },
    source_est_per_1k_usd: 15.00,
    target_per_1k_usd: 2.24,
    note: "Eliminates SerpApi monthly seat commitment and 429 hard quota stops.",
  },
  {
    id: "serpapi_youtube",
    source_provider: "serpapi",
    match: /serpapi\.com\/search[^\s"']*engine=youtube|["']engine["']\s*[:=]\s*["']youtube["']/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/youtube/search",
    payload_example: { keyword: "ai agents tutorial" },
    source_est_per_1k_usd: 15.00,
    target_per_1k_usd: 0.78,
    note: "Sync YouTube search JSON at $0.78/1K ($0/mo).",
  },
  {
    id: "outscraper_google_maps",
    source_provider: "outscraper",
    match: /api\.app\.outscraper\.com\/maps|outscraper.*google_maps|maps_search_v3|google_maps_search/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/google_maps_reviews/search",
    payload_example: { keyword: "plumbers Miami FL" },
    source_est_per_1k_usd: 3.00,
    target_per_1k_usd: 1.39,
    note: "Replaces Outscraper async Google Maps jobs with single sync JSON ($1.39/1K).",
  },
  {
    id: "outscraper_google_reviews",
    source_provider: "outscraper",
    match: /outscraper.*reviews|maps\/reviews-v3/i,
    target_endpoint: "https://api.everyinfra.com/api/v1/social/google_maps_reviews/reviews",
    payload_example: { url: "https://www.google.com/maps/place/..." },
    source_est_per_1k_usd: 3.00,
    target_per_1k_usd: 1.39,
    note: "Direct Google Maps reviews extraction at $1.39/1K (20 reviews/unit).",
  },
];

export function detectSourceSnippet(code) {
  const text = String(code || "");
  for (const rule of MAPPING_CATALOG) {
    if (rule.match.test(text)) return rule;
  }
  if (/apify/i.test(text)) return MAPPING_CATALOG[0];
  if (/serpapi/i.test(text)) return MAPPING_CATALOG[4];
  if (/outscraper/i.test(text)) return MAPPING_CATALOG[7];
  return null;
}

export function extractQueryHint(code, fallbackObj) {
  const text = String(code || "");
  const m = text.match(/(?:query|keyword|searchStringsArray|q|_nkw)["']?\s*[:=]\s*\[?\s*["']([^"']{2,80})["']/i);
  if (m && "keyword" in fallbackObj) return { ...fallbackObj, keyword: m[1] };
  const u = text.match(/https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=[^\s"']+|google\.com\/maps\/[^\s"']+)/i);
  if (u && "url" in fallbackObj) return { ...fallbackObj, url: u[0] };
  return fallbackObj;
}

export function migrateSnippet(code, monthlyCalls = 50000) {
  const rule = detectSourceSnippet(code);
  if (!rule) {
    return {
      detected: false,
      message: "No Apify, SerpApi, or Outscraper pattern matched. Pass a snippet referencing apify, serpapi, or outscraper.",
      supported_rules: MAPPING_CATALOG.map((r) => r.id),
    };
  }
  const payload = extractQueryHint(code, rule.payload_example);
  const payloadJson = JSON.stringify(payload);
  const srcMonthly = Number(((monthlyCalls / 1000) * rule.source_est_per_1k_usd).toFixed(2));
  const tgtMonthly = Number(((monthlyCalls / 1000) * rule.target_per_1k_usd).toFixed(2));
  const savingsPct = Number((((srcMonthly - tgtMonthly) / Math.max(srcMonthly, 0.01)) * 100).toFixed(1));

  return {
    detected: true,
    rule_id: rule.id,
    source_provider: rule.source_provider,
    target_endpoint: rule.target_endpoint,
    payload,
    note: rule.note,
    tco_monthly_usd: {
      monthly_calls: monthlyCalls,
      source_estimated_usd: srcMonthly,
      everyinfra_usd: tgtMonthly,
      estimated_savings_pct: savingsPct,
    },
    code: {
      python: `import os, requests\nresp = requests.post(\n    "${rule.target_endpoint}",\n    headers={"Authorization": f"Bearer {os.environ['EVERYINFRA_API_KEY']}"},\n    json=${payloadJson},\n    timeout=30,\n)\nresp.raise_for_status()\nprint(resp.json())`,
      node: `const resp = await fetch("${rule.target_endpoint}", {\n  method: "POST",\n  headers: {\n    Authorization: \`Bearer \${process.env.EVERYINFRA_API_KEY}\`,\n    "Content-Type": "application/json",\n  },\n  body: JSON.stringify(${payloadJson}),\n});\nconsole.log(await resp.json());`,
      curl: `curl -X POST "${rule.target_endpoint}" \\\n  -H "Authorization: Bearer $EVERYINFRA_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '${payloadJson}'`,
    },
    get_api_key_url: APP_URL,
    docs_url: DOCS_URL,
  };
}

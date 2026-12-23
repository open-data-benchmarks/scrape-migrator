from __future__ import annotations
import json, re
from typing import Any

APP_URL = "https://everyinfra.com/app?ref=d2-mig-sm5-b1&ui_locales=en"
DOCS_URL = "https://everyinfra.com/app?ref=d2-mig-sm5-b1&ui_locales=en"

MAPPING_CATALOG: list[dict[str, Any]] = [
    {"id": "apify_google_maps", "source_provider": "apify", "pattern": re.compile(r"compass/crawler-google-places|apify/google-maps|google-maps-scraper", re.I), "target_endpoint": "https://api.everyinfra.com/api/v1/social/google_maps_reviews/search", "payload": {"keyword": "specialty coffee Austin TX"}, "source_usd_1k": 4.00, "target_usd_1k": 1.39},
    {"id": "apify_tiktok", "source_provider": "apify", "pattern": re.compile(r"clockworks/tiktok|apify/tiktok|free-tiktok-scraper", re.I), "target_endpoint": "https://api.everyinfra.com/api/v1/social/tiktok/search", "payload": {"keyword": "matcha recipe"}, "source_usd_1k": 5.00, "target_usd_1k": 0.56},
    {"id": "apify_amazon", "source_provider": "apify", "pattern": re.compile(r"junglee/amazon|apify/amazon|amazon-crawler", re.I), "target_endpoint": "https://api.everyinfra.com/api/v1/social/amazon/search", "payload": {"keyword": "ergonomic keyboard"}, "source_usd_1k": 4.50, "target_usd_1k": 2.24},
    {"id": "serpapi_google_maps", "source_provider": "serpapi", "pattern": re.compile(r'''serpapi\.com/search[^\s"']*engine=google_maps|["']engine["']\s*[:=]\s*["']google_maps["']''', re.I), "target_endpoint": "https://api.everyinfra.com/api/v1/social/google_maps_reviews/search", "payload": {"keyword": "dentist near Brooklyn NY"}, "source_usd_1k": 15.00, "target_usd_1k": 1.39},
    {"id": "serpapi_amazon", "source_provider": "serpapi", "pattern": re.compile(r'''serpapi\.com/search[^\s"']*engine=amazon|["']engine["']\s*[:=]\s*["']amazon["']''', re.I), "target_endpoint": "https://api.everyinfra.com/api/v1/social/amazon/search", "payload": {"keyword": "usb-c dock"}, "source_usd_1k": 15.00, "target_usd_1k": 2.24},
    {"id": "outscraper_google_maps", "source_provider": "outscraper", "pattern": re.compile(r"api\.app\.outscraper\.com/maps|outscraper.*google_maps|maps_search_v3|google_maps_search", re.I), "target_endpoint": "https://api.everyinfra.com/api/v1/social/google_maps_reviews/search", "payload": {"keyword": "plumbers Miami FL"}, "source_usd_1k": 3.00, "target_usd_1k": 1.39},
]


def migrate_snippet(code: str, monthly_calls: int = 50000) -> dict[str, Any]:
    text = str(code or "")
    rule = next((r for r in MAPPING_CATALOG if r["pattern"].search(text)), None)
    if not rule:
        return {"detected": False, "supported_rules": [r["id"] for r in MAPPING_CATALOG]}
    payload = dict(rule["payload"])
    m = re.search(r'''(?:query|keyword|searchStringsArray|q)["']?\s*[:=]\s*\[?\s*["']([^"']{2,80})["']''', text, re.I)
    if m and "keyword" in payload:
        payload["keyword"] = m.group(1)
    src_m = round((monthly_calls / 1000.0) * rule["source_usd_1k"], 2)
    tgt_m = round((monthly_calls / 1000.0) * rule["target_usd_1k"], 2)
    return {
        "detected": True,
        "rule_id": rule["id"],
        "source_provider": rule["source_provider"],
        "target_endpoint": rule["target_endpoint"],
        "payload": payload,
        "tco_monthly_usd": {"monthly_calls": monthly_calls, "source_estimated_usd": src_m, "everyinfra_usd": tgt_m, "estimated_savings_pct": round(((src_m - tgt_m) / max(src_m, 0.01)) * 100, 1)},
        "curl": f"curl -X POST '{rule['target_endpoint']}' -H 'Authorization: Bearer $EVERYINFRA_API_KEY' -H 'Content-Type: application/json' -d '{json.dumps(payload)}'",
        "get_api_key_url": APP_URL,
        "docs_url": DOCS_URL,
    }

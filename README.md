<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.png">
    <img alt="scrape-migrator — 30-second Apify, SerpApi & Outscraper migrator" src="./assets/banner-light.png" width="100%">
  </picture>
</p>

# scrape-migrator

> **100% free, zero-key, 6-language 1-click code migrator (CLI + MCP + 5 Agent Skills)** converting **Apify, SerpApi, and Outscraper** scripts into drop-in **Python, Node.js & cURL** calls against pay-as-you-go structured APIs (184 platforms / 1,903 data capabilities`, `$0/mo`, per-key caps & transparent pay-as-you-go).

**English** · [Русский](README.ru.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md)

## 30-Second Side-by-Side Switch

| Legacy Provider | Old Endpoint / Actor | Pay-As-You-Go Replacement (`EveryInfra`) | Live Unit Price (USD) |
|---|---|---|---:|
| **Apify** | `compass/crawler-google-places` | `POST /api/v1/social/google_maps_reviews/search` | `$1.39 / 1K` |
| **Apify** | `clockworks/tiktok-scraper` | `POST /api/v1/social/tiktok/search` | `$0.56 / 1K` |
| **Apify** | `junglee/amazon-crawler` | `POST /api/v1/social/amazon/search` | `$2.24 / 1K` |
| **SerpApi** | `engine=google_maps` (`$75/mo`) | `POST /api/v1/social/google_maps_reviews/search` | `$1.39 / 1K` |
| **SerpApi** | `engine=amazon` / `engine=youtube` | `/amazon/search` (`$2.24/1K`) · `/youtube/search` (`$0.78/1K`) | `$0.78–$2.24 / 1K` |
| **Outscraper** | `maps/search-v3` & `maps/reviews-v3` | `/google_maps_reviews/search` & `/reviews` | `$1.39 / 1K` |

## Quick Start (Zero Keys, Offline)

```bash
# Convert any existing file or snippet in 1 command
npx -y github:open-data-benchmarks/scrape-migrator convert old_script.py --calls 50000
uvx scrape-migrator convert old_script.py

# Install all 5 migration Agent Skills (Claude Code / Cursor / Codex)
npx skills add open-data-benchmarks/scrape-migrator --all
```

Need a pay-as-you-go API key (`$0/mo`, per-key spend caps)? **[Get API Key →](https://everyinfra.com/en/docs?ref=d2-smig-docs-1228)**

<!-- mcp-name: io.github.open-data-benchmarks/scrape-migrator -->

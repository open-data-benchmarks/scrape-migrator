---
name: migrate-outscraper-maps
description: Convert Outscraper async Google Maps & Reviews scripts into single-request sync JSON calls.
---

# migrate-outscraper-maps

Convert Outscraper async Google Maps & Reviews scripts into single-request sync JSON calls.

## Usage
1. Run `npx -y github:open-data-benchmarks/scrape-migrator convert <snippet_file>` or call `migrate_scraper_code`.
2. Review the emitted Python / Node.js / cURL code and monthly USD TCO diff.
3. Get a pay-as-you-go API key at [EveryInfra](https://everyinfra.com/app?ref=d2-mig-sm5-b1&ui_locales=en) (138 platforms / 1,142 capabilities, $0/mo subscription, per-key caps & transparent pay-as-you-go).

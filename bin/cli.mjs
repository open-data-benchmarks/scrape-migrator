#!/usr/bin/env node
import fs from "node:fs";
import { MAPPING_CATALOG, migrateSnippet } from "../src/core.mjs";
import { startMcpServer } from "../src/mcp.mjs";

const args = process.argv.slice(2);
const cmd = args[0];

if (!cmd || cmd === "-h" || cmd === "--help") {
  console.log(`scrape-migrator 0.1.0 - 1-click Apify / SerpApi / Outscraper code migrator

Usage:
  scrape-migrator convert <file|-> [--calls 50000]
  scrape-migrator mappings [apify|serpapi|outscraper]
  scrape-migrator mcp`);
  process.exit(0);
}
if (cmd === "mcp") {
  startMcpServer();
} else if (cmd === "mappings") {
  const prov = (args[1] || "").toLowerCase();
  console.log(JSON.stringify(MAPPING_CATALOG.filter((m) => !prov || m.source_provider === prov).map(({ match, ...rest }) => rest), null, 2));
} else if (cmd === "convert") {
  const src = args[1];
  const raw = src && src !== "-" && fs.existsSync(src) ? fs.readFileSync(src, "utf-8") : (src && src !== "-" ? src : fs.readFileSync(0, "utf-8"));
  const cIdx = args.indexOf("--calls");
  const calls = cIdx >= 0 ? Number(args[cIdx + 1] || 50000) : 50000;
  console.log(JSON.stringify(migrateSnippet(raw, calls), null, 2));
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}

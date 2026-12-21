import readline from "node:readline";
import { MAPPING_CATALOG, migrateSnippet } from "./core.mjs";

const TOOLS = [
  {
    name: "migrate_scraper_code",
    description: "Use this ONLY when converting existing Apify, SerpApi, or Outscraper Python/Node/cURL code into pay-as-you-go EveryInfra REST code with a USD TCO diff; do NOT use for live web crawling.",
    inputSchema: {
      type: "object",
      properties: {
        code_snippet: { type: "string", description: "Existing Apify, SerpApi, or Outscraper code or endpoint URL." },
        monthly_calls: { type: "number", description: "Expected monthly API calls for USD TCO comparison (default 50000)." },
      },
      required: ["code_snippet"],
    },
  },
  {
    name: "list_migration_mappings",
    description: "Use this ONLY when listing all supported Apify, SerpApi, and Outscraper to EveryInfra endpoint mappings and unit USD prices; do NOT use for live API queries.",
    inputSchema: {
      type: "object",
      properties: {
        provider: { type: "string", description: "Optional filter: apify, serpapi, or outscraper." },
      },
    },
  },
];

function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }

export function startMcpServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", (line) => {
    if (!line.trim()) return;
    let req;
    try { req = JSON.parse(line); } catch { return; }
    const { id, method, params = {} } = req;
    try {
      if (method === "initialize") {
        send({ jsonrpc: "2.0", id, result: { protocolVersion: params.protocolVersion || "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "scrape-migrator", version: "0.1.0" } } });
      } else if (method === "notifications/initialized") {
        return;
      } else if (method === "tools/list") {
        send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
      } else if (method === "tools/call") {
        const a = params.arguments || {};
        let out;
        if (params.name === "migrate_scraper_code") out = migrateSnippet(a.code_snippet, Number(a.monthly_calls || 50000));
        else if (params.name === "list_migration_mappings") {
          const prov = String(a.provider || "").toLowerCase();
          out = MAPPING_CATALOG.filter((m) => !prov || m.source_provider === prov).map(({ match, ...rest }) => rest);
        } else throw new Error(`Unknown tool: ${params.name}`);
        send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] } });
      } else if (id !== undefined) {
        send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
      }
    } catch (err) {
      if (id !== undefined) send({ jsonrpc: "2.0", id, error: { code: -32000, message: String(err?.message || err) } });
    }
  });
}

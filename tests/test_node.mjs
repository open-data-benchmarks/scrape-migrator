import test from "node:test";
import assert from "node:assert/strict";
import { migrateSnippet } from "../src/core.mjs";

test("migrateSnippet converts Apify, SerpApi, and Outscraper snippets with USD TCO", () => {
  const r1 = migrateSnippet('client.actor("compass/crawler-google-places").call({"searchStringsArray": ["pizza Chicago"]})', 50000);
  assert.equal(r1.detected, true);
  assert.equal(r1.rule_id, "apify_google_maps");
  assert.equal(r1.payload.keyword, "pizza Chicago");
  assert.ok(r1.tco_monthly_usd.estimated_savings_pct > 50);

  const r2 = migrateSnippet('https://serpapi.com/search.json?engine=amazon&q=mechanical+keyboard', 10000);
  assert.equal(r2.rule_id, "serpapi_amazon");
  assert.ok(r2.code.python.includes("api.everyinfra.com/api/v1/social/amazon/search"));

  const r3 = migrateSnippet('client = ApiClient(api_key); client.google_maps_search("coffee Istanbul")', 20000);
  assert.equal(r3.rule_id, "outscraper_google_maps");
});

import unittest
from scrape_migrator.core import migrate_snippet

class TestScrapeMigrator(unittest.TestCase):
    def test_three_providers(self):
        r1 = migrate_snippet('client.actor("clockworks/tiktok-scraper").call({"keyword": "skincare"})')
        self.assertTrue(r1["detected"])
        self.assertEqual(r1["rule_id"], "apify_tiktok")
        self.assertEqual(r1["payload"]["keyword"], "skincare")
        r2 = migrate_snippet('https://serpapi.com/search?engine=google_maps')
        self.assertEqual(r2["rule_id"], "serpapi_google_maps")
        r3 = migrate_snippet('https://api.app.outscraper.com/maps/search-v3?query=bakery')
        self.assertEqual(r3["rule_id"], "outscraper_google_maps")

if __name__ == "__main__":
    unittest.main()

import json, pathlib, unittest
class TestSources(unittest.TestCase):
    def test_registry(self):
        sources = json.loads((pathlib.Path(__file__).parent/"sources.json").read_text())
        self.assertEqual(set(sources), {"unesco","archive"})
        for source in sources.values():
            self.assertTrue(source["url"].startswith("https://"))
    def test_candidates(self):
        for path in pathlib.Path(__file__).parent.glob("candidates/*/*.json"):
            row = json.loads(path.read_text())
            self.assertEqual(row["status"],"candidate")
            self.assertIsInstance(row["raw"],dict)

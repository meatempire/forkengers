"""Unit and mutation tests for the Forkengers catalog pipeline."""
import copy
from pathlib import Path
import sys
import unittest

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import build_all
import validate_data


class CatalogValidationTests(unittest.TestCase):
    def setUp(self):
        self.catalog = validate_data.load()

    def test_live_catalog_passes_validation(self):
        self.assertGreaterEqual(len(self.catalog["projects"]), 55)
        self.assertEqual(len(self.catalog["categories"]), 9)

    def test_duplicate_repo_rejected_case_insensitively(self):
        mutated = copy.deepcopy(self.catalog)
        mutated["projects"][1]["repo"] = mutated["projects"][0]["repo"].upper()
        with self.assertRaisesRegex(ValueError, "duplicate"):
            validate_data.validate(mutated)

    def test_invalid_repo_slug_rejected(self):
        mutated = copy.deepcopy(self.catalog)
        mutated["projects"][0]["repo"] = "https://github.com/owner/repo"
        with self.assertRaisesRegex(ValueError, "owner/repo"):
            validate_data.validate(mutated)

    def test_unknown_category_rejected(self):
        mutated = copy.deepcopy(self.catalog)
        mutated["projects"][0]["category"] = "nonexistent-category"
        with self.assertRaisesRegex(ValueError, "unknown"):
            validate_data.validate(mutated)

    def test_negative_or_boolean_stars_rejected(self):
        for bad in (-1, True, "100"):
            mutated = copy.deepcopy(self.catalog)
            mutated["projects"][0]["stars"] = bad
            with self.assertRaisesRegex(ValueError, "stars"):
                validate_data.validate(mutated)

    def test_missing_chinese_translation_rejected(self):
        mutated = copy.deepcopy(self.catalog)
        mutated["projects"][0]["breakthroughZh"] = "   "
        with self.assertRaisesRegex(ValueError, "breakthroughZh"):
            validate_data.validate(mutated)

    def test_missing_agent_install_fields_rejected(self):
        mutated = copy.deepcopy(self.catalog)
        mutated["projects"][0]["agentInstallNotesZh"] = ""
        with self.assertRaisesRegex(ValueError, "agentInstallNotesZh"):
            validate_data.validate(mutated)


class BuildGeneratorTests(unittest.TestCase):
    def test_configure_derives_https_pages_url(self):
        config = build_all.configure("octocat")
        self.assertEqual(config["repoOwner"], "octocat")
        self.assertEqual(config["pagesUrl"], "https://octocat.github.io/forkengers/")

    def test_configure_rejects_invalid_owner(self):
        with self.assertRaisesRegex(ValueError, "Invalid GitHub owner"):
            build_all.configure("bad/owner")

    def test_readme_renders_all_projects_and_categories_in_both_languages(self):
        data = validate_data.load()
        config = build_all.configure("octocat")
        for zh in (False, True):
            text = build_all.readme(data, config, zh)
            for category in data["categories"]:
                self.assertIn(f'<a id="{category["id"]}"></a>', text)
            for project in data["projects"]:
                self.assertIn(f"https://github.com/{project['repo']}", text)
            self.assertIn("https://api.star-history.com/svg?repos=octocat/forkengers", text)


if __name__ == "__main__":
    unittest.main()

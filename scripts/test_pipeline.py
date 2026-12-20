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
        self.assertGreaterEqual(len(self.catalog["projects"]), 65)
        self.assertEqual(len(self.catalog["categories"]), 10)
        self.assertGreaterEqual(len(self.catalog["pioneers"]), 20)

    def test_invalid_project_pioneer(self):
        project = self.catalog["projects"][0]
        project["pioneerId"] = "missing"
        with self.assertRaisesRegex(ValueError, "pioneerId"):
            validate_data.validate(self.catalog)
        del project["pioneerId"]
        with self.assertRaisesRegex(ValueError, "pioneerId"):
            validate_data.validate(self.catalog)

    def test_pioneer_fields_and_uniqueness(self):
        row = self.catalog["pioneers"][0]
        for field in ("name", "creator", "tribute", "tributeZh", "id", "officialUrl"):
            with self.subTest(field=field), self.assertRaisesRegex(ValueError, field):
                old = row[field]
                row[field] = " "
                validate_data.validate(self.catalog)
            row[field] = old
        row["id"] = self.catalog["pioneers"][1]["id"]
        with self.assertRaisesRegex(ValueError, "duplicate"):
            validate_data.validate(self.catalog)

    def test_invalid_official_url(self):
        for url in ("http://example.com", "https://", "https:///path", "https://bad host"):
            self.catalog["pioneers"][0]["officialUrl"] = url
            with self.subTest(url=url), self.assertRaisesRegex(ValueError, "officialUrl"):
                validate_data.validate(self.catalog)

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

    def test_invalid_preview_fields_rejected(self):
        mutated = copy.deepcopy(self.catalog)
        mutated["projects"][0]["previewImage"] = "http://insecure.example/img.png"
        with self.assertRaisesRegex(ValueError, "previewImage"):
            validate_data.validate(mutated)
        mutated2 = copy.deepcopy(self.catalog)
        mutated2["projects"][0]["previewKind"] = "audio"
        with self.assertRaisesRegex(ValueError, "previewKind"):
            validate_data.validate(mutated2)
        mutated3 = copy.deepcopy(self.catalog)
        mutated3["projects"][0]["previewKind"] = "video"
        mutated3["projects"][0].pop("previewVideo", None)
        mutated3["projects"][0].pop("demoUrl", None)
        with self.assertRaisesRegex(ValueError, "requires previewVideo or demoUrl"):
            validate_data.validate(mutated3)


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
            self.assertNotRegex(text, r"(?i)lock-in|breaks lock-in|replaces\s*/\s*ports|bilingual|小白|傻瓜")
            for pioneer in data["pioneers"]:
                self.assertIn(f"]({pioneer['officialUrl']})", text)
            for category in data["categories"]:
                self.assertIn(f'<a id="{category["id"]}"></a>', text)
            for project in data["projects"]:
                self.assertIn(f"https://github.com/{project['repo']}", text)
                self.assertIn(f'<a id="install-{project["id"]}"></a>', text)
            self.assertNotIn("https://github.com/<owner>/<repo>", text)
            self.assertIn("https://api.star-history.com/svg?repos=octocat/forkengers", text)

    def test_published_catalog_preserves_attribution_and_source(self):
        data = validate_data.load()
        original = copy.deepcopy(data)
        public = validate_data.public_catalog(data)
        self.assertEqual(data, original)
        self.assertEqual(public["pioneers"], data["pioneers"])
        for source, published in zip(data["projects"], public["projects"], strict=True):
            self.assertEqual(source, dict(published, originalLimitation=source["originalLimitation"]))
        for path, content in build_all.outputs(data, build_all.configure("octocat")):
            if path.startswith("docs/") and Path(path).suffix in {".html", ".js", ".json", ".svg", ".txt"}:
                with self.subTest(path=path):
                    self.assertNotRegex(content.decode(), r"(?i)lock-in|replaces\s*/\s*ports|bilingual|小白|傻瓜")

    def test_llms_txt_includes_all_projects_and_skills(self):
        data = validate_data.load()
        config = build_all.configure("octocat")
        text = build_all.llms_txt(data, config)
        for pioneer in data["pioneers"]:
            self.assertIn(f"Pioneer: {pioneer['name']} by {pioneer['creator']} ({pioneer['officialUrl']})", text)
        self.assertIn("forkengers-finder/SKILL.md", text)
        self.assertIn("forkengers-installer/SKILL.md", text)
        for project in data["projects"]:
            self.assertIn(f"https://github.com/{project['repo']}", text)


def resolve_repo_path(root: Path, rel: str) -> Path:
    if not isinstance(rel, str) or not rel or rel.startswith("/") or "\\" in rel:
        raise ValueError(f"Invalid relative manifest path: {rel!r}")
    resolved = (root / rel).resolve()
    root_resolved = root.resolve()
    if resolved != root_resolved and root_resolved not in resolved.parents:
        raise ValueError(f"Path escapes repository root: {rel!r}")
    return resolved


def validate_marketplace_manifest(root: Path, obj: dict) -> None:
    if not isinstance(obj.get("plugins"), list) or not obj["plugins"]:
        raise ValueError("marketplace.json must define a non-empty plugins array")
    for entry in obj["plugins"]:
        src = entry.get("source")
        src_path = resolve_repo_path(root, src)
        if not src_path.is_dir():
            raise ValueError(f"Missing marketplace source directory: {src}")
        for skill in entry.get("skills", []):
            skill_dir = resolve_repo_path(src_path, skill)
            if not (skill_dir / "SKILL.md").is_file():
                raise ValueError(f"Missing marketplace SKILL.md: {skill}")


class PluginManifestTests(unittest.TestCase):
    def test_portable_root_plugin_manifest_matches_agent_plugins_schema(self):
        import json

        root = validate_data.ROOT
        obj = json.loads((root / "plugin.json").read_text(encoding="utf-8"))
        self.assertEqual(obj.get("$schema"), "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json")
        self.assertEqual(obj.get("name"), "forkengers")
        self.assertIsInstance(obj.get("repository"), str)
        self.assertTrue(obj["repository"].startswith("https://"))
        self.assertNotIn("skills", obj)

    def test_all_ecosystem_manifests_valid_and_paths_exist(self):
        import json

        root = validate_data.ROOT
        manifests = [
            ".claude-plugin/plugin.json",
            ".claude-plugin/marketplace.json",
            ".codex-plugin/plugin.json",
            ".antigravity-plugin/plugin.json",
        ]
        for rel in manifests:
            path = root / rel
            self.assertTrue(path.is_file(), f"Missing manifest {rel}")
            obj = json.loads(path.read_text(encoding="utf-8"))
            self.assertEqual(obj.get("name"), "forkengers")
            skills = obj.get("skills")
            if isinstance(skills, str):
                self.assertTrue(resolve_repo_path(root, skills).is_dir(), f"Bad skills path in {rel}")
            elif isinstance(skills, list):
                for s in skills:
                    self.assertTrue((resolve_repo_path(root, s) / "SKILL.md").is_file(), f"Missing SKILL.md for {s} in {rel}")
            if rel.endswith("marketplace.json"):
                validate_marketplace_manifest(root, obj)
                self.assertNotIn("homepage", obj.get("metadata") or {})
            logo = (obj.get("interface") or {}).get("logo")
            if logo:
                self.assertTrue(resolve_repo_path(root, logo).is_file(), f"Missing logo {logo} in {rel}")

    def test_marketplace_validator_rejects_missing_or_escaping_source(self):
        import json

        root = validate_data.ROOT
        obj = json.loads((root / ".claude-plugin/marketplace.json").read_text(encoding="utf-8"))
        bad_missing = copy.deepcopy(obj)
        bad_missing["plugins"][0]["source"] = "./nonexistent-plugin"
        with self.assertRaisesRegex(ValueError, "Missing marketplace source"):
            validate_marketplace_manifest(root, bad_missing)
        bad_escape = copy.deepcopy(obj)
        bad_escape["plugins"][0]["source"] = "../ops"
        with self.assertRaisesRegex(ValueError, "escapes repository root"):
            validate_marketplace_manifest(root, bad_escape)

    def test_skills_have_yaml_frontmatter_and_agents_mirror(self):
        root = validate_data.ROOT
        for name in ("forkengers-finder", "forkengers-installer"):
            src = root / "skills" / name / "SKILL.md"
            mirror = root / ".agents" / "skills" / name / "SKILL.md"
            self.assertTrue(src.is_file())
            self.assertTrue(mirror.is_file())
            text = src.read_text(encoding="utf-8")
            self.assertTrue(text.startswith("---\nname: " + name))
            self.assertEqual(src.read_bytes().replace(b"\r\n", b"\n"), mirror.read_bytes().replace(b"\r\n", b"\n"))


if __name__ == "__main__":
    unittest.main()
